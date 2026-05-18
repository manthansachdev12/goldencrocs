import { createOrder } from "../../src/lib/orders";

const products = [
  { id: 1, name: "MacBook Air M3", price: 1199 },
  { id: 2, name: "iPhone 15", price: 999 },
  { id: 3, name: "Samsung S24", price: 899 },
  { id: 4, name: "Sony Headphones", price: 299 }
];

export default function Products() {

  return (

    <div className="p-10">

      <h1 className="text-2xl font-bold mb-6">
        Products
      </h1>

      <div className="grid grid-cols-4 gap-6">

        {products.map((p) => (

          <div
            key={p.id}
            className="border rounded-lg p-4 shadow hover:shadow-lg"
          >

            <div className="h-40 bg-gray-200 rounded mb-3"></div>

            <h3 className="font-semibold">
              {p.name}
            </h3>

            <p>${p.price}</p>

            <button
              className="mt-2 bg-black text-white px-3 py-1 rounded"
              onClick={() => createOrder(p)}
            >
              Order
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}