import { NextResponse } from "next/server";

// Redirect legacy /?section=x URLs to their dedicated routes.
const sectionRoutes = {
	about: "/",
	projects: "/projects",
	professional: "/professional",
	more: "/more",
};

export function middleware(request) {
	const section = request.nextUrl.searchParams.get("section");
	if (section && sectionRoutes[section] !== undefined) {
		const url = request.nextUrl.clone();
		url.pathname = sectionRoutes[section];
		url.searchParams.delete("section");
		return NextResponse.redirect(url, 308);
	}
	return NextResponse.next();
}

export const config = {
	matcher: "/",
};
