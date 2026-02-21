export async function getStaticProps() {
  return {
    props: {
      product: {
        name: "Sample SSG Product",
        price: Math.floor(Math.random() * 1000),
        generatedAt: new Date().toISOString(),
      },
    },
  };
}

export default function SSGPage({
  product,
}: {
  product: { name: string; price: number; generatedAt: string };
}) {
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
