import { Inter, Geist_Mono } from "next/font/google";
import "./globals.css";
import Background from "./components/background";
import Nav from "./components/nav";
import Footer from "./components/footer";

const inter = Inter({
	variable: "--font-inter",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

export const metadata = {
	title: {
		default: "Brad Hendrickson — Full-Stack Developer",
		template: "%s — Brad Hendrickson",
	},
	description:
		"Full-stack developer building software that bridges construction, finance, and operations — integrations, automation, and tools people actually use.",
};

export default function RootLayout({ children }) {
	return (
		<html lang="en">
			<body
				className={`${inter.variable} ${geistMono.variable} antialiased bg-paper text-ink font-sans min-h-screen flex flex-col`}
			>
				<Background />
				<Nav />
				<main className="flex-1">{children}</main>
				<Footer />
			</body>
		</html>
	);
}
