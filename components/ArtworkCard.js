import useSWR from "swr";
import { Card, Button } from "react-bootstrap";
import Link from "next/link";

export default function ArtworkCard({ objectID }) {
  // Fetch artwork details from the Met Museum API using SWR
  const { data, error } = useSWR(`https://collectionapi.metmuseum.org/public/collection/v1/objects/${objectID}`);

  // Some IDs in search results have no public record; show a small note instead of a full 404 page
  if (error) {
    return (
      <Card>
        <Card.Body>
          <Card.Title>Not available</Card.Title>
          <Card.Text>The Met has no public details for object {objectID}.</Card.Text>
        </Card.Body>
      </Card>
    );
  }
  if (!data) return null;  // Show nothing if data is still loading

  return (
    <Card>
      {/* Display artwork image or a placeholder if not available */}
      <Card.Img variant="top" src={data.primaryImageSmall || "https://placehold.co/375x375?text=Not+Available"} />
      <Card.Body>
        <Card.Title>{data.title || "N/A"}</Card.Title>
        <Card.Text>
          {data.objectDate || "N/A"} - {data.classification || "N/A"} - {data.medium || "N/A"}
        </Card.Text>
        
        {/* Button to view detailed artwork page */}
        <Link href={`/artwork/${objectID}`} passHref>
          <Button variant="primary">View ID: {objectID}</Button>
        </Link>
      </Card.Body>
    </Card>
  );
}
