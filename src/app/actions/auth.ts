"use server";

import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const secretKey = process.env.JWT_SECRET || "tovirex-super-secret-key-123456789";
const key = new TextEncoder().encode(secretKey);

export async function encrypt(payload: any) {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("24h")
    .sign(key);
}

export async function decrypt(input: string): Promise<any> {
  const { payload } = await jwtVerify(input, key, {
    algorithms: ["HS256"],
  });
  return payload;
}

export async function login(prevState: any, formData: FormData) {
  const user = formData.get("username") as string;
  const pwd = formData.get("password") as string;

  const expectedUser = process.env.ADMIN_USERNAME || "admin";
  const expectedPassword = process.env.ADMIN_PASSWORD || "password123";

  if (user === expectedUser && pwd === expectedPassword) {
    const expires = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours
    const session = await encrypt({ user, expires });

    (await cookies()).set("session", session, { expires, httpOnly: true });
    
    redirect("/admin");
  }

  return { error: "Invalid username or password" };
}

export async function logout() {
  (await cookies()).set("session", "", { expires: new Date(0) });
  redirect("/admin/login");
}
