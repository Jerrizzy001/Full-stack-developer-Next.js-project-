import { useAtom } from 'jotai';
import { useState, useEffect } from 'react';
import useSWR from 'swr';
import Error from 'next/error';
import { Card, Button } from 'react-bootstrap';
import { favouritesAtom } from '@/store';
import { addToFavourites, removeFromFavourites } from '@/lib/userData';

const fetcher = (url) => fetch(url).then((res) => res.json());

export default function ArtworkCardDetail({ objectID }) {
  const { data, error } = useSWR(
    objectID ? `https://collectionapi.metmuseum.org/public/collection/v1/objects/${objectID}` : null,
    fetcher
  );

  const [favouritesList, setFavouritesList] = useAtom(favouritesAtom);
  const [showAdded, setShowAdded] = useState(false);

  useEffect(() => {
    setShowAdded(favouritesList?.includes(objectID));
  }, [favouritesList, objectID]);

  const favouritesClicked = async () => {
    let updatedList;

    if (showAdded) {
      // Remove from favourites
      updatedList = await removeFromFavourites(objectID);
      setShowAdded(false);
    } else {
      // Add to favourites
      updatedList = await addToFavourites(objectID);
      setShowAdded(true);
    }

    // Update favourites list in the atom immediately
    setFavouritesList(updatedList);
  };

  if (error) return <Error statusCode={404} />;
  if (!data) return <p>Loading...</p>;

  return (
    <Card className="mb-3">
      {data.primaryImage && (
        <Card.Img variant="top" src={data.primaryImage} alt={data.title || 'Artwork Image'} />
      )}
      <Card.Body>
        <Card.Title>{data.title || 'N/A'}</Card.Title>
        <Card.Text>
          <strong>Date:</strong> {data.objectDate || 'N/A'}
          <br />
          <strong>Classification:</strong> {data.classification || 'N/A'}
          <br />
          <strong>Medium:</strong> {data.medium || 'N/A'}
          <br />
          <br />
          <strong>Artist:</strong> {data.artistDisplayName || 'N/A'}
          {data.artistWikidata_URL && (
            <>
              {' '}
              (<a href={data.artistWikidata_URL} target="_blank" rel="noreferrer">
                Wiki
              </a>)
            </>
          )}
          <br />
          <strong>Credit Line:</strong> {data.creditLine || 'N/A'}
          <br />
          <strong>Dimensions:</strong> {data.dimensions || 'N/A'}
        </Card.Text>

        <Button
          variant={showAdded ? 'primary' : 'outline-primary'}
          onClick={favouritesClicked}
        >
          {showAdded ? '+ Favourite (added)' : '+ Favourite'}
        </Button>
      </Card.Body>
    </Card>
  );
}
