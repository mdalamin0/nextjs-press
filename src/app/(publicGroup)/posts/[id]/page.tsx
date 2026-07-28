const NewsDetailsPage = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  const { id } = await params;
  const data = await fetch(`${process.env.BACKEND_API_URL}/api/posts/${id}`);
  const post = await data.json();
  console.log(post);

  return <div>News details with id: {id}</div>;
};

export default NewsDetailsPage;
