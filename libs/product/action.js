"use server";

import db from "@/libs/db";
import { revalidatePath } from "next/cache";

export async function addProduct(formData) {
  const name = formData.get("name");
  const price = formData.get("price");
  const stock = formData.get("stock");

  await db.query(
    "INSERT INTO products (name, price, stock, category_id) VALUES (?, ?, ?, ?)",
    [name, price, stock, 1]
  );

  revalidatePath("/product");
}

export async function deleteProduct(formData) {
  const id = formData.get("id");

  await db.query(
    "DELETE FROM products WHERE id = ?",
    [id]
  );

  revalidatePath("/product");
}