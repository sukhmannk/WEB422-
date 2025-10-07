import { Card } from 'react-bootstrap';

export default function PageHeader({ text, subtext }) {
  return (
    <>
      <Card className="bg-light border-0 shadow-sm">
        <Card.Body>
          <h4>{text}</h4>
          {subtext && <p className="mb-0 text-muted">{subtext}</p>}
        </Card.Body>
      </Card>
      <br />
    </>
  );
}
