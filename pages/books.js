import { useState, useEffect } from 'react';
import useSWR from 'swr';
import { useRouter } from 'next/router';
import { Pagination, Table } from 'react-bootstrap';
import PageHeader from '@/components/PageHeader';

export default function Books() {
  const router = useRouter();
  const [page, setPage] = useState(1);
  const [pageData, setPageData] = useState(null);

  const queryString = typeof window !== 'undefined' ? new URLSearchParams(router.query).toString() : '';
  const hasQuery = router && Object.keys(router.query).length > 0;

  // only fetch when we have query parameters
  const { data, error } = useSWR(
    hasQuery ? `https://openlibrary.org/search.json?${queryString}&page=${page}&limit=10` : null
  );

  useEffect(() => {
    if (data) setPageData(data);
  }, [data]);

  const previous = () => { if (page > 1) setPage(page - 1); };
  const next = () => { setPage(page + 1); };

  if (!hasQuery) {
    return (
      <>
        <PageHeader text="Search Results" subtext="No search executed yet — use the search form." />
        <p>Use the Search page to run a query (Author is required).</p>
      </>
    );
  }

  if (error) return <p>Error loading books.</p>;
  if (!data) return <p>Loading...</p>;

  const subtext = Object.entries(router.query).map(([k,v]) => `${k}: ${v}`).join(', ');

  return (
    <>
      <PageHeader text="Search Results" subtext={subtext} />
      <Table striped hover responsive className="shadow-sm">
        <thead className="table-success">
          <tr>
            <th>Title</th>
            <th>First Published</th>
          </tr>
        </thead>
        <tbody>
          {pageData?.docs?.map((book, idx) => (
            <tr key={idx} onClick={() => router.push(`/works/${book.key.split('/').pop()}`)}>
              <td>{book.title}</td>
              <td>{book.first_publish_year || 'N/A'}</td>
            </tr>
          ))}
        </tbody>
      </Table>

      <Pagination>
        <Pagination.Prev onClick={previous} />
        <Pagination.Item>{page}</Pagination.Item>
        <Pagination.Next onClick={next} />
      </Pagination>
    </>
  );
}
