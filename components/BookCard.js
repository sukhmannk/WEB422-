import useSWR from 'swr';
import { Card, Button } from 'react-bootstrap';
import Error from 'next/error';
import Link from 'next/link';

export default function BookCard({ workId }) {
  const { data, error } = useSWR(`https://openlibrary.org/works/${workId}.json`);

  if (error) return <Error statusCode={404} />;
  if (!data) return <p>Loading...</p>;

  const imgSrc = data.covers ? `https://covers.openlibrary.org/b/id/${data.covers[0]}-M.jpg` : 'https://placehold.co/200x300?text=No+Cover';

  return (
    <Card className="h-100 shadow-sm">
      <Card.Img
        variant="top"
        src={imgSrc}
        alt={data.title || ''}
        onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/200x300?text=No+Cover'; }}
        className="rounded-top"
      />
      <Card.Body>
        <Card.Title>{data.title || ''}</Card.Title>
        <Card.Text>{data.first_publish_date || 'N/A'}</Card.Text>
        <Link href={`/works/${workId}`} className="btn btn-primary">View</Link>
      </Card.Body>
    </Card>
  );
}
