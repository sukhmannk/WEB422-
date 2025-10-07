import { Container, Row, Col, Button } from 'react-bootstrap';
import { useAtom } from 'jotai';
import { favouritesAtom } from '../store';

import { useState, useEffect } from 'react';


export default function BookDetails({ book, workId, showFavouriteBtn = true }) {
  const [favouritesList, setFavouritesList] = useAtom(favouritesAtom);
  const [showAdded, setShowAdded] = useState(false);

  useEffect(() => {
    setShowAdded(!!(favouritesList && workId && favouritesList.includes(workId)));
  }, [favouritesList, workId]);

  if (!book) return null;

  function favouritesClicked() {
    if (showAdded) {
      setFavouritesList(current => current.filter(fav => fav !== workId));
      setShowAdded(false);
    } else {
      setFavouritesList(current => [...current, workId]);
      setShowAdded(true);
    }
  }

  return (
    <Container>
      <Row>
        <Col lg="4">
          <img
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = "https://placehold.co/400x600?text=No+Cover";
            }}
            className="img-fluid w-100 rounded"
            src={`https://covers.openlibrary.org/b/id/${book?.covers?.[0]}-L.jpg`}
            alt="Book Cover"
          />
          <br/><br/>
        </Col>

        <Col lg="8">
          <h3>{book.title}</h3>

          {book.description && (
            <p>{ typeof book.description === 'string' ? book.description : book.description.value }</p>
          )}

          {book.subject_people && (
            <>
              <h5>Characters</h5>
              <p>{book.subject_people.join(', ')}</p>
            </>
          )}

          {book.subject_places && (
            <>
              <h5>Settings</h5>
              <p>{book.subject_places.join(', ')}</p>
            </>
          )}

          {book.links && (
            <>
              <h5>More Information</h5>
              {book.links.map((l, i) => (
                <div key={i}>
                  <a href={l.url} target="_blank" rel="noreferrer">{l.title}</a>
                </div>
              ))}
            </>
          )}

          {showFavouriteBtn && (
            <div className="mt-3">
              <Button
                variant={showAdded ? 'primary' : 'outline-primary'}
                onClick={favouritesClicked}
              >
                {showAdded ? '+ Favourite (added)' : '+ Favourite'}
              </Button>
            </div>
          )}
        </Col>
      </Row>
    </Container>
  );
}
