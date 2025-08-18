"use server";
export const getBreedImages = async (breed: string) => {
  try {
    const res = await fetch(
      `https://dog.ceo/api/breed/${breed.toLowerCase()}/images/random/10`
    );
    const data = await res.json();
    return {
      status: "success",
      images: data.message,
    };
  } catch (error) {
    return {
      status: "error",
      message: "Failed to fetch breed images",
    };
  }
};
