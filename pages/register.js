import { useState } from "react";
import { useRouter } from "next/router";
import { registerUser } from "@/lib/authenticate";
import { Form, Button, Card, Alert } from "react-bootstrap";

export default function Register() {
  const router = useRouter();
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [password2, setPassword2] = useState("");
  const [warning, setWarning] = useState(null);
  const [notice, setNotice] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setWarning(null);
    setNotice(null);
    try {
      const { needsConfirmation } = await registerUser(userName, password, password2);
      if (needsConfirmation) {
        setNotice(
          "Almost done: we sent a confirmation link to " + userName.trim() +
            ". Open it, then log in. If you already have an account, just log in."
        );
        setPassword("");
        setPassword2("");
      } else {
        router.push("/login");
      }
    } catch (err) {
      setWarning(err.message);
    }
  }

  return (
    <Card className="mt-5">
      <Card.Body>
        <h5>Register</h5>
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3" controlId="userName">
            <Form.Label>Email</Form.Label>
            <Form.Control
              type="email"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="password">
            <Form.Label>Password</Form.Label>
            <Form.Control
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="password2">
            <Form.Label>Confirm Password</Form.Label>
            <Form.Control
              type="password"
              value={password2}
              onChange={(e) => setPassword2(e.target.value)}
              required
            />
          </Form.Group>

          {warning && <Alert variant="danger">{warning}</Alert>}
          {notice && <Alert variant="success">{notice}</Alert>}

          <Button variant="primary" type="submit">Register</Button>
        </Form>
      </Card.Body>
    </Card>
  );
}