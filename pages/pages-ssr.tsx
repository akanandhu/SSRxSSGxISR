export async function getServerSideProps() {
  const res = await fetch("http://localhost:3000/api/product");
  const product = await res.json();
  return {
    props: {
      product,
    },
  };
}

export default function SSRPage({
  product,
}: {
  product: { name: string; price: number; generatedAt: string };
}) {
  console.log("SSR: Rendering on client...");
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
