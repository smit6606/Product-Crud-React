import { useEffect, useState } from "react";

export default function App() {
  const [id, setId] = useState<string>("");
  const [name, setName] = useState<string>("");
  const [price, setPrice] = useState<string>("");
  const [category, setCategory] = useState<string>("");
  const [inStock, setInStock] = useState<boolean>(true);
  const [createdAt, setCreatedAt] = useState<string>("");
  const [editId, setEditId] = useState<number | undefined>(undefined);

  const [products, setProducts] = useState<any[]>(
    localStorage.getItem("products")
      ? JSON.parse(localStorage.getItem("products") as string)
      : []
  );

  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);

  const handleSubmit = (event: any) => {
    event.preventDefault();

    const newProduct = {
      id,
      name,
      price,
      category,
      inStock,
      createdAt,
    };

    if (editId === undefined) {
      setProducts((prev) => [...prev, newProduct]);
    } else {
      const data = products.map((p, index) =>
        editId === index ? newProduct : p
      );
      setProducts(data);
      setEditId(undefined);
    }

    setId("");
    setName("");
    setPrice("");
    setCategory("");
    setInStock(true);
    setCreatedAt("");
  };

  const deleteProduct = (i: number) => {
    setProducts((allProducts) =>
      allProducts.filter((_, index) => index !== i)
    );
  };

  return (
    <div>
      <form className="max-w-sm mx-auto" onSubmit={handleSubmit}>
        <h1 className="text-xl font-bold mb-4">Add Product Form</h1>

        {/* Product Id */}
        <div className="mb-5">
          <label className="block mb-2.5 text-sm font-medium text-heading">
            Product Id
          </label>
          <input
            type="number"
            value={id}
            onChange={(e) => setId(e.target.value)}
            className="bg-neutral-secondary-medium border w-full px-3 py-2.5"
            required
          />
        </div>

        {/* Product Name */}
        <div className="mb-5">
          <label className="block mb-2.5 text-sm font-medium text-heading">
            Product Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="bg-neutral-secondary-medium border w-full px-3 py-2.5"
            required
          />
        </div>

        {/* Product Price */}
        <div className="mb-5">
          <label className="block mb-2.5 text-sm font-medium text-heading">
            Product Price
          </label>
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="bg-neutral-secondary-medium border w-full px-3 py-2.5"
            required
          />
        </div>

        {/* Product Category */}
        <div className="mb-5">
          <label className="block mb-2.5 text-sm font-medium text-heading">
            Product Category
          </label>
          <input
            type="text"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="bg-neutral-secondary-medium border w-full px-3 py-2.5"
            required
          />
        </div>

        {/* In Stock */}
        <div className="mb-5">
          <label className="block mb-2.5 text-sm font-medium text-heading">
            Product In Stock
          </label>

          <div>
            <input
              type="radio"
              name="stock"
              checked={inStock}
              onChange={() => setInStock(true)}
            />{" "}
            In Stock
          </div>

          <div>
            <input
              type="radio"
              name="stock"
              checked={!inStock}
              onChange={() => setInStock(false)}
            />{" "}
            Out of Stock
          </div>
        </div>

        {/* Created At */}
        <div className="mb-5">
          <label className="block mb-2.5 text-sm font-medium text-heading">
            Product Created At
          </label>
          <input
            type="date"
            value={createdAt}
            onChange={(e) => setCreatedAt(e.target.value)}
            className="bg-neutral-secondary-medium border w-full px-3 py-2.5"
            required
          />
        </div>

        <button
          type="submit"
          className="text-white bg-black px-4 py-2.5 rounded"
        >
          Submit
        </button>
      </form>

      <table className="min-w-full mt-10 border border-slate-400">
        <thead>
          <tr>
            <th className="border px-4 py-2">ID</th>
            <th className="border px-4 py-2">Name</th>
            <th className="border px-4 py-2">Price</th>
            <th className="border px-4 py-2">Category</th>
            <th className="border px-4 py-2">In Stock</th>
            <th className="border px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product, index) => (
            <tr key={index}>
              <td className="border px-4 py-2">{product.id}</td>
              <td className="border px-4 py-2">{product.name}</td>
              <td className="border px-4 py-2">{product.price}</td>
              <td className="border px-4 py-2">{product.category}</td>
              <td className="border px-4 py-2">
                {product.inStock ? "Yes" : "No"}
              </td>
              <td className="border px-4 py-2">
                <button
                  onClick={() => deleteProduct(index)}
                  className="bg-red-600 text-white px-3 py-1 rounded"
                >
                  Delete
                </button>
                <button
                  onClick={() => {
                    setEditId(index);
                    setId(product.id);
                    setName(product.name);
                    setPrice(product.price);
                    setCategory(product.category);
                    setInStock(product.inStock);
                    setCreatedAt(product.createdAt);
                  }}
                  className="bg-green-600 text-white px-3 py-1 rounded ml-2"
                >
                  Edit
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
