import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import useSWR from 'swr';
import { Row, Col, Card, Pagination } from 'react-bootstrap';
import ArtworkCard from '../../components/ArtworkCard';
import validObjectIDList from '@/public/data/validObjectIDList.json';

const PER_PAGE = 12;
// The Met retired its v1 search endpoint on Oct 1, 2026. v1.1 takes the same filters,
// plus offset/limit (max 500 per request).
const SEARCH_URL = 'https://collectionapi.metmuseum.org/public/collection/v1.1/search';
const SEARCH_LIMIT = 500;

export default function Artwork() {
  const [artworkList, setArtworkList] = useState(null);
  const [page, setPage] = useState(1);
  const router = useRouter();
  const finalQuery = router.asPath.split('?')[1];

  const { data, error } = useSWR(
    finalQuery ? `${SEARCH_URL}?${finalQuery}&limit=${SEARCH_LIMIT}` : null
  );

  useEffect(() => {
    if (data && !data.objectIDs) {
      // The Met API returns objectIDs: null when nothing matches
      setArtworkList([]);
      setPage(1);
    } else if (data?.objectIDs) {
      let filteredResults = validObjectIDList.objectIDs.filter((x) => data.objectIDs.includes(x));

      let results = [];
      for (let i = 0; i < filteredResults.length; i += PER_PAGE) {
        const chunk = filteredResults.slice(i, i + PER_PAGE);
        results.push(chunk);
      }

      setArtworkList(results);
      setPage(1);
    }
  }, [data]);

  const previousPage = () => {
    if (page > 1) setPage((prev) => prev - 1);
  };

  const nextPage = () => {
    if (page < artworkList.length) setPage((prev) => prev + 1);
  };

  if (error) {
    return (
      <Card className="mt-4">
        <Card.Body>
          <h4>Search isn&apos;t working right now</h4>
          <p>The Met&apos;s collection didn&apos;t answer. Please try again in a moment.</p>
        </Card.Body>
      </Card>
    );
  }
  if (!artworkList) return <p>Loading...</p>;

  return (
    <div>
      {artworkList.length > 0 ? (
        <>
          <Row className="gy-4">
            {artworkList[page - 1].map((objectID) => (
              <Col lg={3} key={objectID}>
                <ArtworkCard objectID={objectID} />
              </Col>
            ))}
          </Row>
          <Row className="mt-4">
            <Col>
              <Pagination>
                <Pagination.Prev onClick={previousPage} disabled={page === 1} />
                <Pagination.Item>{page}</Pagination.Item>
                <Pagination.Next onClick={nextPage} disabled={page === artworkList.length} />
              </Pagination>
            </Col>
          </Row>
        </>
      ) : (
        <Card className="mt-4">
          <Card.Body>
            <h4>Nothing Found</h4>
            <p>Try searching for something else.</p>
          </Card.Body>
        </Card>
      )}
    </div>
  );
}