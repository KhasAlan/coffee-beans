
"use client";

import { Button } from "@/components/ui/button";
import { useMobile } from "@/hooks/use-mobile";
import { useTablet } from "@/hooks/use-tablet";
import { useSession, signOut } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";
import { MobileMenu } from "./mobile-menu";
import { TabletMenu } from "./tablet-menu";

export default function Header() {
    const isMobile = useMobile();
    const isTablet = useTablet();
    const { data: session, status } = useSession();

    const isLoggedIn = status === "authenticated";
    const userName =
        session?.user?.name || session?.user?.email || "Profile";

    if (isMobile) {
        return (
            <div className="flex justify-between items-center px-10 py-4 fixed top-0 left-0 right-0 z-50 bg-transparent w-full">
                <MobileMenu />
            </div>
        );
    }

    if (isTablet) {
        return (
            <div className="flex justify-between items-center px-10 py-4 fixed top-0 left-0 right-0 z-50 bg-transparent w-full">
                <TabletMenu />
            </div>
        );
    }

    return (
        <div className="flex justify-between items-center px-10 py-4 fixed top-0 left-0 right-0 z-50 bg-transparent w-full">
            <Link href="/">
                <Image
                    src="/logo.png"
                    alt="logo"
                    width={135}
                    height={100}
                />
            </Link>

            <ul className="flex gap-12">
                <li>
                    <Link href="/" className="font-playfair text-sm text-white">
                        Home
                    </Link>
                </li>
                <li>
                    <Link href="/menu" className="font-playfair text-sm text-white">
                        Menu
                    </Link>
                </li>
                <li>
                    <Link href="/about" className="font-playfair text-sm text-white">
                        About
                    </Link>
                </li>
                <li>
                    <Link href="/contact" className="font-playfair text-sm text-white">
                        Contact
                    </Link>
                </li>
                <li>
                    <Link href="/users" className="font-playfair text-sm text-white">
                        Our Team
                    </Link>
                </li>
            </ul>

            <div className="flex items-center gap-4">
                {status === "loading" ? (
                    <span className="text-white text-sm">
                        Loading...
                    </span>
                ) : isLoggedIn ? (
                    <>
                        <Link
                            href="/profile"
                            className="font-playfair text-sm text-white"
                        >
                            {userName}
                        </Link>

                        <Button
                            variant="outline"
                            onClick={() => signOut({ callbackUrl: "/" })}
                        >
                            Sign Out
                        </Button>
                    </>
                ) : (
                    <Link href="/auth/signin">
                        <Button variant="outline">
                            Sign In
                        </Button>
                    </Link>
                )}
            </div>
        </div>
    );
}
