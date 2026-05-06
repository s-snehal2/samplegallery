import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";

export async function middleware(req: NextRequest) {
  let res = NextResponse.next();

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return req.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => {
            res.cookies.set(name, value, options);
          });
        },
      },
    },
  );

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { pathname } = req.nextUrl;

  // 🔒 PROTECT DOCS
  if (!user && pathname.startsWith("/docs")) {
    const url = req.nextUrl.clone();
    url.pathname = "/login";

    // 🔥 store original URL
    url.searchParams.set("redirect", pathname);

    return NextResponse.redirect(url);
  }

  // 🔁 redirect docs root
  if (pathname === "/docs") {
    return NextResponse.redirect(new URL("/docs/introduction", req.url));
  }

  return res;
}

export const config = {
  matcher: ["/docs/:path*"],
};
