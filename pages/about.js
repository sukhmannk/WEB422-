import PageHeader from '@/components/PageHeader';
import BookDetails from '@/components/BookDetails';

export default function About({ book }) {
  // hard-coded workId (the same used in getStaticProps)
  const workId = 'OL19661412W';

  return (
    <>
      <PageHeader text="About the Developer – SUKHMANDEEP KAUR" subtext="WEB422 Assignment" />
      <p>Hello! I’m SUkhmandeep Kaur, a WEB422 student who loves building web apps.</p>
      <p>Below is one of my favourite books fetched from the Open Library API:</p>
      <BookDetails book={book} workId={workId} showFavouriteBtn={false} />
    </>
  );
}

export async function getStaticProps() {
  const res = await fetch('https://openlibrary.org/works/OL19661412W.json');
  const data = await res.json();
  return { props: { book: data } };
}
