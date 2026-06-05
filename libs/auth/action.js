"use server";

import { signIn, signOut } from "@/auth";
import { AuthError } from "next-auth";

export async function authenticate(formData) {
  try {
    await signIn("credentials", {
      username: formData.get("username"),
      password: formData.get("password"),
      redirectTo: "/product",
    });
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case "CredentialsSignin":
          return "Username atau Password salah";
        default:
          return "Terjadi kesalahan";
      }
    }

    throw error;
  }
}

export async function handleLogout() {
  await signOut({
    redirectTo: "/login",
  });
}