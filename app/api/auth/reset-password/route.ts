import { NextRequest, NextResponse } from "next/server";
import { verifyResetToken, hashPassword } from "@/lib/auth";
import { updatePassword, findUserById } from "@/lib/users-db";

export async function POST(req: NextRequest) {
  const { token, password } = await req.json();

  if (!token || !password) {
    return NextResponse.json({ error: "Missing token or password" }, { status: 400 });
  }
  if (password.length < 8) {
    return NextResponse.json({ error: "Password must be at least 8 characters" }, { status: 400 });
  }

  const decoded = verifyResetToken(token);
  if (!decoded) {
    return NextResponse.json({ error: "This reset link is invalid or has expired." }, { status: 400 });
  }

  const user = await findUserById(decoded.userId);
  if (!user) {
    return NextResponse.json({ error: "Account not found." }, { status: 404 });
  }

  await updatePassword(user.id, await hashPassword(password));
  return NextResponse.json({ ok: true });
}
