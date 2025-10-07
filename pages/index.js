import { useForm } from 'react-hook-form';
import { useRouter } from 'next/router';
import { Form, Button, Row, Col } from 'react-bootstrap';
import PageHeader from '@/components/PageHeader';

export default function Home() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const router = useRouter();

  const onSubmit = (data) => {
    router.push({
      pathname: '/books',
      query: Object.fromEntries(Object.entries(data).filter(([_, v]) => v !== ''))
    });
  };

  return (
    <div>
      <PageHeader text="Search" subtext="Search openlibrary.org by author, title, subject, language or year" />

      <Form onSubmit={handleSubmit(onSubmit)}>
        <Row className="g-3">
          <Col md={6}>
            <Form.Group controlId="author">
              <Form.Label>Author *</Form.Label>
              <Form.Control
                type="text"
                {...register('author', { required: true })}
                className={errors.author ? 'is-invalid' : ''}
              />
              {errors.author && <div className="invalid-feedback">Author is required</div>}
            </Form.Group>
          </Col>

          <Col md={6}>
            <Form.Group controlId="title">
              <Form.Label>Title</Form.Label>
              <Form.Control type="text" {...register('title')} />
            </Form.Group>
          </Col>

          <Col md={4}>
            <Form.Group controlId="subject">
              <Form.Label>Subject</Form.Label>
              <Form.Control type="text" {...register('subject')} />
            </Form.Group>
          </Col>

          <Col md={4}>
            <Form.Group controlId="language">
              <Form.Label>Language (e.g. eng)</Form.Label>
              <Form.Control type="text" {...register('language')} />
            </Form.Group>
          </Col>

          <Col md={4}>
            <Form.Group controlId="first_publish_year">
              <Form.Label>First Publish Year</Form.Label>
              <Form.Control type="text" {...register('first_publish_year')} />
            </Form.Group>
          </Col>

          <Col xs={12}>
            <Button type="submit" className="mt-2">Search</Button>
          </Col>
        </Row>
      </Form>
    </div>
  );
}
