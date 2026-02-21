const getProduct = async () => {
  const res = await fetch("http://localhost:3000/api/product",{
    cache: "no-store",
  });
  return await res.json();
};

export default async function SSRApp() {
  const product = await getProduct();
  return (
    <div>
      <h1>Pages Router — SSR</h1>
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
