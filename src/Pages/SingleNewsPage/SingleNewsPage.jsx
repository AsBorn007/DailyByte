import { useParams } from "react-router-dom";

const SingleNewsPage = () => {
  const { id } = useParams();

  console.log(id);

  return (
    <main>
      <h1>News ID: {id}</h1>
    </main>
  );
};

export default SingleNewsPage
