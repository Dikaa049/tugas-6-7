import db from "@/libs/db";
import { handleLogout } from "@/libs/auth/action";
import {
  addProduct,
  deleteProduct,
} from "@/libs/product/action";

export default async function ProductPage() {
  const [products] = await db.query(
    "SELECT * FROM products"
  );

  return (
    <main className="min-h-screen bg-gray-100 p-10">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-black">
          Data Produk
        </h1>

        <form action={handleLogout}>
          <button
            type="submit"
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
          >
            Logout
          </button>
        </form>
      </div>

      {/* FORM TAMBAH PRODUK */}
      <form
        action={addProduct}
        className="bg-white p-6 rounded-lg shadow mb-6"
      >
        <div className="flex gap-3">
          <input
            type="text"
            name="name"
            placeholder="Nama Produk"
            required
            className="border p-3 rounded text-black flex-1"
          />

          <input
            type="number"
            name="price"
            placeholder="Harga"
            required
            className="border p-3 rounded text-black"
          />

          <input
            type="number"
            name="stock"
            placeholder="Stok"
            required
            className="border p-3 rounded text-black"
          />

          <button
            type="submit"
            className="bg-green-500 hover:bg-green-600 text-white px-5 py-3 rounded"
          >
            Tambah
          </button>
        </div>
      </form>

      {/* TABEL PRODUK */}
      <table className="w-full bg-white shadow-lg rounded-lg overflow-hidden">
        <thead>
          <tr className="bg-blue-600 text-white">
            <th className="p-4 text-center">ID</th>
            <th className="p-4 text-left">Nama Produk</th>
            <th className="p-4 text-right">Harga</th>
            <th className="p-4 text-center">Stok</th>
            <th className="p-4 text-center">Aksi</th>
          </tr>
        </thead>

        <tbody>
          {products.map((item) => (
            <tr
              key={item.id}
              className="border-b hover:bg-gray-50 text-black"
            >
              <td className="p-4 text-center">
                {item.id}
              </td>

              <td className="p-4">
                {item.name}
              </td>

              <td className="p-4 text-right">
                Rp{" "}
                {Number(item.price).toLocaleString(
                  "id-ID"
                )}
              </td>

              <td className="p-4 text-center">
                {item.stock}
              </td>

              <td className="p-4 text-center">
                <form action={deleteProduct}>
                  <input
                    type="hidden"
                    name="id"
                    value={item.id}
                  />

                  <button
                    type="submit"
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
                  >
                    Hapus
                  </button>
                </form>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}