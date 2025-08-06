"use client";
import { useId } from "react";

import Logo from "@/components/icons/logo";
import { Button } from "@/components/ui/button";
import UserMenu from "@/components/user-menu";
import { useConvexAuth } from "convex/react";
import Link from "next/link";
import SearchBar from "./SearchBar";

export default function Header() {
  const id = useId();
  const { isAuthenticated, isLoading } = useConvexAuth();
  if (isLoading) return <div>Loading...</div>;
  return (
    <header className="border-b px-4 md:px-6">
      <div className="flex flex-col lg:flex-row items-center gap-4 p-4">
        <div className="flex items-center justify-between w-full lg:w-auto gap-4">
          <Link
            href="/"
            className="text-primary shrink-0 hover:text-primary/90 flex items-center justify-center"
          >
            <Logo /> <span className="text-2xl font-medium">Eventer</span>
          </Link>

          <div className="lg:hidden">
            {!isAuthenticated ? <Button>Login</Button> : <UserMenu />}
          </div>
        </div>
        <div className="w-full lg:max-w-2xl">
          <SearchBar />
        </div>

        <div className="hidden lg:block ml-auto">
          {!isAuthenticated ? (
            <Button className="cursor-pointer">Login</Button>
          ) : (
            <div className="flex items-center gap-3">
              <Link href={"/seller"}>
                <Button className="cursor-pointer">Sell Tickets</Button>
              </Link>
              <Link href={"/tickets"}>
                <Button variant={"outline"} className="cursor-pointer">
                  My Tickets
                </Button>
              </Link>
              <UserMenu />
            </div>
          )}
        </div>

        {/* mobile */}

        <div className="lg:hidden w-full flex justify-center gap-3 ">
          <Link href={"/seller"} className="flex-1 w-full">
            <Button size={"sm"} className="w-full cursor-pointer">
              Sell Tickets
            </Button>
          </Link>
          <Link href={"/tickets"} className="flex-1 w-full">
            <Button
              size={"sm"}
              variant={"outline"}
              className="w-full cursor-pointer"
            >
              My Tickets
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
