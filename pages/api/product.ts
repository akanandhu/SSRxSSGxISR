import { NextApiRequest, NextApiResponse } from "next";

export default async function handler(
  _req: NextApiRequest,
  res: NextApiResponse,
) {
  console.log("API Fired");
  await new Promise((resolve) => setTimeout(resolve, 800)); // Simulate a delay
  res.status(200).json({
    name: "Demo Product",
    price: Math.floor(Math.random() * 1000),
    generatedAt: new Date().toISOString(),
  });
}
