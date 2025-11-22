"use server";
 import { signIn, signOut } from "next-auth/react";

export const login = async () => {
  "use client";
  await signIn("github", { callbackUrl: "/" });
};

export const logout = async () => {
  "use client";
  await signOut({ callbackUrl: "/auth/signin" });
};