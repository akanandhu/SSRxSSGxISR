export async function getStaticProps() {
  console.log("ISR: Generating static props...");
  return {
    props: {
      product: {
        name: "Sample ISR Product",
        price: Math.floor(Math.random() * 1000),
        generatedAt: new Date().toISOString(),
      },
    },
    revalidate: 10, 
  };
}

export default function ISRPage({
  product,
}: {
  product: { name: string; price: number; generatedAt: string };
}) {
  console.log("ISR: Rendering on client...");
  return (
    <div>
      <h1>Pages Router — ISR</h1>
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
