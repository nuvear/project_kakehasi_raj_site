import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import {
  DEFAULT_LOCALE,
  hasPublicLocalePrefix,
  shouldSkipLocalePrefix,
} from "@/lib/i18n";
import { RR_MARKDOWN_ROUTES, RR_PAGE_ROUTES } from "@/lib/rr-routes";

const RR_ROUTES = new Set<string>([...RR_PAGE_ROUTES, ...RR_MARKDOWN_ROUTES]);
const RR_PREFIX = "/rr-en";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Static book pages have no locale prefix. Restrict rewrites to generated routes.
  if (pathname === "/using-ai-well" || pathname.startsWith("/using-ai-well/")) {
    const route = pathname.replace(/\/$/, "");
    const pages = new Set([
      "/using-ai-well",
      "/using-ai-well/about",
      "/using-ai-well/appendices/answers",
      "/using-ai-well/appendices/drce",
      "/using-ai-well/appendices/platform-facts",
      "/using-ai-well/appendices/training",
      "/using-ai-well/author",
      "/using-ai-well/changes",
      "/using-ai-well/chapters/01",
      "/using-ai-well/chapters/02",
      "/using-ai-well/chapters/03",
      "/using-ai-well/chapters/04",
      "/using-ai-well/chapters/05",
      "/using-ai-well/chapters/06",
      "/using-ai-well/chapters/07",
      "/using-ai-well/chapters/08",
      "/using-ai-well/chapters/09",
      "/using-ai-well/chapters/10",
      "/using-ai-well/chapters/11",
      "/using-ai-well/chapters/12",
      "/using-ai-well/chapters/13",
      "/using-ai-well/chapters/14",
      "/using-ai-well/chapters/15",
      "/using-ai-well/chapters/16",
      "/using-ai-well/chapters/17",
      "/using-ai-well/chapters/18",
      "/using-ai-well/checklist",
      "/using-ai-well/contents",
      "/using-ai-well/corrections",
      "/using-ai-well/editions/first",
      "/using-ai-well/editions/first/about",
      "/using-ai-well/editions/first/appendices/answers",
      "/using-ai-well/editions/first/appendices/platform-facts",
      "/using-ai-well/editions/first/appendices/training",
      "/using-ai-well/editions/first/author",
      "/using-ai-well/editions/first/changes",
      "/using-ai-well/editions/first/chapters/01",
      "/using-ai-well/editions/first/chapters/02",
      "/using-ai-well/editions/first/chapters/03",
      "/using-ai-well/editions/first/chapters/04",
      "/using-ai-well/editions/first/chapters/05",
      "/using-ai-well/editions/first/chapters/06",
      "/using-ai-well/editions/first/chapters/07",
      "/using-ai-well/editions/first/chapters/08",
      "/using-ai-well/editions/first/chapters/09",
      "/using-ai-well/editions/first/chapters/10",
      "/using-ai-well/editions/first/chapters/11",
      "/using-ai-well/editions/first/chapters/12",
      "/using-ai-well/editions/first/chapters/13",
      "/using-ai-well/editions/first/chapters/14",
      "/using-ai-well/editions/first/chapters/15",
      "/using-ai-well/editions/first/chapters/16",
      "/using-ai-well/editions/first/chapters/17",
      "/using-ai-well/editions/first/chapters/18",
      "/using-ai-well/editions/first/checklist",
      "/using-ai-well/editions/first/contents",
      "/using-ai-well/editions/first/corrections",
      "/using-ai-well/editions/first/glossary",
      "/using-ai-well/editions/first/mind-maps",
      "/using-ai-well/editions/first/parts/01",
      "/using-ai-well/editions/first/parts/01/notes",
      "/using-ai-well/editions/first/parts/02",
      "/using-ai-well/editions/first/parts/02/notes",
      "/using-ai-well/editions/first/parts/03",
      "/using-ai-well/editions/first/parts/03/notes",
      "/using-ai-well/editions/first/parts/04",
      "/using-ai-well/editions/first/parts/04/notes",
      "/using-ai-well/editions/first/parts/05",
      "/using-ai-well/editions/first/parts/05/notes",
      "/using-ai-well/editions/first/parts/06",
      "/using-ai-well/editions/first/parts/06/notes",
      "/using-ai-well/editions/first/practice",
      "/using-ai-well/editions/first/privacy",
      "/using-ai-well/editions/first/prompts",
      "/using-ai-well/editions/first/reference",
      "/using-ai-well/editions/first/resources",
      "/using-ai-well/editions/first/rights",
      "/using-ai-well/editions/first/saved",
      "/using-ai-well/editions/first/sources",
      "/using-ai-well/glossary",
      "/using-ai-well/mind-maps",
      "/using-ai-well/parts/01",
      "/using-ai-well/parts/01/notes",
      "/using-ai-well/parts/02",
      "/using-ai-well/parts/02/notes",
      "/using-ai-well/parts/03",
      "/using-ai-well/parts/03/notes",
      "/using-ai-well/parts/04",
      "/using-ai-well/parts/04/notes",
      "/using-ai-well/parts/05",
      "/using-ai-well/parts/05/notes",
      "/using-ai-well/parts/06",
      "/using-ai-well/parts/06/notes",
      "/using-ai-well/practice",
      "/using-ai-well/preface",
      "/using-ai-well/privacy",
      "/using-ai-well/prompts",
      "/using-ai-well/reference",
      "/using-ai-well/resources",
      "/using-ai-well/rights",
      "/using-ai-well/saved",
      "/using-ai-well/sources"
]);
    if (!pages.has(route)) return new NextResponse("Book page not found", {status: 404});
    const book = request.nextUrl.clone();
    book.pathname = route + "/index.html";
    return NextResponse.rewrite(book);
  }

  // English pages in the new theme are served from the (rr) route group.
  if (pathname === RR_PREFIX || pathname.startsWith(`${RR_PREFIX}/`)) {
    const url = request.nextUrl.clone();
    url.pathname = `/en${pathname.slice(RR_PREFIX.length)}`;
    return NextResponse.redirect(url);
  }
  const route = pathname.length > 1 ? pathname.replace(/\/$/, "") : pathname;
  if (RR_ROUTES.has(route)) {
    const url = request.nextUrl.clone();
    url.pathname = `${RR_PREFIX}${route.slice("/en".length)}`;
    return NextResponse.rewrite(url);
  }

  if (shouldSkipLocalePrefix(pathname) || hasPublicLocalePrefix(pathname)) {
    return;
  }

  request.nextUrl.pathname = `/${DEFAULT_LOCALE}${pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  matcher: [
    // Skip Next internals, APIs, and generic static files.
    "/((?!_next|api/|.*\\..*).*)",
    // Dotted crawler files used to be excluded by the extension skip above,
    // so [locale] treated them as languages. Match them explicitly instead.
    "/robots.txt",
    "/sitemap.xml",
  ],
};
