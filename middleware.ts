// middleware.ts (place at project root, same folder as package.json)
import { NextResponse, type NextRequest } from "next/server";

export const config = {
  matcher: ["/((?!_next).*)"],
};

export default function middleware(req: NextRequest) {
  // add a test header so we can see middleware ran
  const res = NextResponse.next();
  res.headers.set("x-mw-test", "yes");
  return res;
}
