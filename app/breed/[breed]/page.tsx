import { getBreedImages } from "@/actions/breeds";

const BreedDetailsPage = async ({
  params,
}: {
  params: Promise<{ breed: string }>;
}) => {
  const { breed } = await params;
  const { images } = await getBreedImages(breed);
  return <div>{JSON.stringify(images, null, 3)}</div>;
};

export default BreedDetailsPage;
