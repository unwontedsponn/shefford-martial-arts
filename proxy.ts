import { NextResponse, type NextRequest } from "next/server";
import { directory } from "@/lib/content";

// Cache Components can start streaming a 200 before a dynamic page calls notFound().
export function proxy(request: NextRequest) {
  const [, section, slug] = request.nextUrl.pathname.split("/");
  const records = section === "clubs" ? directory.clubs : directory.disciplines;
  if (records.some((record) => record.slug === slug))
    return NextResponse.next();
  return NextResponse.rewrite(new URL("/not-found", request.url), {
    status: 404,
  });
}

export const config = { matcher: ["/clubs/:slug", "/disciplines/:slug"] };
