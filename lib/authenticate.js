import { supabase, supabaseConfigured } from "@/lib/supabase";

function requireClient() {
  if (!supabaseConfigured || !supabase) {
    throw new Error(
      "Sign-in isn't set up yet: the app is missing its Supabase settings (NEXT_PUBLIC_SUPABASE_*)."
    );
  }
  return supabase;
}

// Turn Supabase auth errors into messages a person can act on
function friendlyError(err) {
  const msg = (err && err.message) || "";
  if (/invalid login credentials/i.test(msg)) return "That email and password don't match an account.";
  if (/email not confirmed/i.test(msg)) return "Please confirm your email first, using the link we sent you.";
  if (/already registered|already been registered|already exists/i.test(msg))
    return "An account with that email already exists.";
  if (/password should be at least|weak password/i.test(msg))
    return "Please choose a password with at least 6 characters.";
  if (/invalid.*email|unable to validate email/i.test(msg)) return "Please enter a valid email address.";
  if (/rate limit|too many/i.test(msg)) return "Too many attempts. Please wait a moment and try again.";
  if (/failed to fetch|network/i.test(msg))
    return "Can't reach the sign-in service. Please check your connection and try again.";
  return msg || "Something went wrong. Please try again.";
}

// Signed-in user, kept in step with Supabase so the sync helpers below work
let currentUser = null;
let authReadyPromise = null;

// Resolves once Supabase has restored any saved session (it does this asynchronously on page load)
export function waitForAuth() {
  if (typeof window === "undefined" || !supabase) return Promise.resolve(null);
  if (!authReadyPromise) {
    authReadyPromise = supabase.auth.getSession().then(({ data }) => {
      currentUser = (data && data.session && data.session.user) || null;
      return currentUser;
    });
    supabase.auth.onAuthStateChange((_event, session) => {
      currentUser = (session && session.user) || null;
    });
  }
  return authReadyPromise;
}

// Subscribe to sign-in / sign-out changes. Returns an unsubscribe function.
export function onUserChange(callback) {
  if (typeof window === "undefined" || !supabase) {
    callback(null);
    return () => {};
  }
  waitForAuth().then((user) => callback(user));
  const { data } = supabase.auth.onAuthStateChange((_event, session) => {
    callback((session && session.user) || null);
  });
  return () => data.subscription.unsubscribe();
}

// Current signed-in user in the shape the rest of the app expects ({ userName, uid }), or null
export const readToken = () =>
  currentUser ? { userName: currentUser.email, uid: currentUser.id } : null;

export const isAuthenticated = () => readToken() !== null;

export const getCurrentUserId = () => (currentUser ? currentUser.id : null);

// Sign out
export const removeToken = async () => {
  if (supabase) await supabase.auth.signOut();
  currentUser = null;
};

// Sign in with email and password
export const authenticateUser = async (email, password) => {
  const client = requireClient();
  const { data, error } = await client.auth
    .signInWithPassword({ email: email.trim(), password })
    .catch((err) => ({ data: null, error: err }));
  if (error) throw new Error(friendlyError(error));
  currentUser = data.user;
  return true;
};

// Create a new account. Returns { needsConfirmation } so the page can tell the person
// to check their email when the Supabase project requires email confirmation.
export const registerUser = async (email, password, password2) => {
  if (password !== password2) {
    throw new Error("Passwords do not match");
  }
  const client = requireClient();
  const { data, error } = await client.auth
    .signUp({ email: email.trim(), password })
    .catch((err) => ({ data: null, error: err }));
  if (error) throw new Error(friendlyError(error));

  // With email confirmation on, Supabase returns no session (and hides whether the email was taken)
  if (!data.session) return { needsConfirmation: true };

  // Sign out so the person logs in on the next page, matching how the app worked before
  await client.auth.signOut();
  currentUser = null;
  return { needsConfirmation: false };
};
