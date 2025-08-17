const BreedDetailsPage = async ({
  params,
}: {
  params: Promise<{ breed: string }>;
}) => {
  const { breed } = await params;
  return <div>BreedDetailsPage:{breed}</div>;
};

export default BreedDetailsPage;
