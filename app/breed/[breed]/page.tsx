import { getBreedImages } from "@/actions/breeds";
import { DogCarousel } from "@/components/image-carousel/dog-carousel";

const BreedDetailsPage = async ({
  params,
}: {
  params: Promise<{ breed: string }>;
}) => {
  const { breed } = await params;
  const { images } = await getBreedImages(breed);
  return (
    <div className="flex min-h-screen flex-col items-center justify-center">
      <DogCarousel images={images} />
    </div>
  );
};

export default BreedDetailsPage;
