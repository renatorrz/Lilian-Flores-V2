export const getProducts = async () => {
  const response = await fetch("/data/db.json");

  if (!response.ok) {
    throw new Error("Failed to fetch data");
  }

  const data = await response.json();
  return data.products;
};
