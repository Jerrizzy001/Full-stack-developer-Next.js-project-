
import { useRouter } from 'next/router';
import { useForm } from 'react-hook-form';
import { useAtom } from 'jotai';
import { searchHistoryAtom } from '../store';
import { addToHistory } from '@/lib/userData'; // ✅ NEW IMPORT
import { Form, Button, Row, Col, Container } from 'react-bootstrap';

export default function AdvancedSearch() {
  const router = useRouter();
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [searchHistory, setSearchHistory] = useAtom(searchHistoryAtom);

  // ✅ UPDATED: Now async + API integration
  const submitForm = async (data) => {
    // The Met API expects the search-field flag first and q last (q is required by the form)
    let queryParams = [];
    queryParams.push(data.searchBy === "Artist" ? "artistOrCulture=true" : "title=true");
    if (data.geoLocation?.trim()) queryParams.push(`geoLocation=${encodeURIComponent(data.geoLocation.trim())}`);
    if (data.medium?.trim()) queryParams.push(`medium=${encodeURIComponent(data.medium.trim())}`);
    if (data.isHighlight) queryParams.push(`isHighlight=true`);
    if (data.isOnView) queryParams.push(`isOnView=true`);
    if (data.q?.trim()) queryParams.push(`q=${encodeURIComponent(data.q.trim())}`);

    let queryString = queryParams.join("&");

    if (data.q?.trim()) {
      setSearchHistory(await addToHistory(queryString)); // ✅ Save to DB and update atom
      router.push(`/artwork?${queryString}`);
    } else {
      alert("⚠️ Please enter a search term.");
    }
  };

  return (
    <Container>
      <h1 className="mt-4">Advanced Search</h1>
      <Form onSubmit={handleSubmit(submitForm)} className="mt-3">
        <Form.Group controlId="q">
          <Form.Label>Search Query</Form.Label>
          <Form.Control 
            type="text" 
            placeholder="Enter keywords" 
            {...register("q", { required: "Search query is required" })}
            className={errors.q ? "is-invalid" : ""}
          />
          {errors.q && <div className="invalid-feedback">{errors.q.message}</div>}
        </Form.Group>

        <Row className="mt-3">
          <Col md={4}>
            <Form.Group controlId="searchBy">
              <Form.Label>Search By</Form.Label>
              <Form.Select {...register("searchBy")} defaultValue="Title">
                <option value="Title">Title</option>
                <option value="Artist">Artist</option>
              </Form.Select>
            </Form.Group>
          </Col>
          <Col md={4}>
            <Form.Group controlId="geoLocation">
              <Form.Label>Geo Location</Form.Label>
              <Form.Control type="text" placeholder="Enter location" {...register("geoLocation")} />
            </Form.Group>
          </Col>
          <Col md={4}>
            <Form.Group controlId="medium">
              <Form.Label>Medium</Form.Label>
              <Form.Control type="text" placeholder="Enter medium" {...register("medium")} />
            </Form.Group>
          </Col>
        </Row>

        <Row className="mt-3">
          <Col md={2}>
            <Form.Check type="checkbox" label="Highlighted" {...register("isHighlight")} />
          </Col>
          <Col md={2}>
            <Form.Check type="checkbox" label="Currently on View" {...register("isOnView")} />
          </Col>
        </Row>

        <Button variant="dark" type="submit" className="mt-3">Submit</Button>
      </Form>
    </Container>
  );
}
