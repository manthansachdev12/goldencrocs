import axios from "axios";

export async function globalProductSearch(query: string) {

  try {

    const res = await axios.get(
      `https://dummyjson.com/products/search?q=${encodeURIComponent(query)}`
    );

    const products = res.data.products;

    if (!products || products.length === 0) {
      return null;
    }

    const p = products[0];

    return `
Product: ${p.title}

Price: $${p.price}

Category: ${p.category}

Description:
${p.description}

Rating: ${p.rating}
`;

  } catch (err) {
    console.error("Product API error:", err);
    return null;
  }
}