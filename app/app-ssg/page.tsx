const getProduct = async () => {
  await new Promise((resolve) => setTimeout(resolve, 800)); // Simulate a delay
  return {
    name: "Sample SSG Product",
    price: Math.floor(Math.random() * 1000),
    generatedAt: new Date().toISOString(),
  };
};

export default async function SSGApp() {
  const product = await getProduct();
  return (
    <div>
      <h1>Pages Router — SSG</h1>
      <p>
        <strong>Name:</strong> {product.name}
      </p>
      <p>
        <strong>Price:</strong> ₹{product.price}
      </p>
      <p>
        <strong>Generated At:</strong> {product.generatedAt}
      </p>
    </div>
  );
}
