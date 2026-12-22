import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { getUser } from "@/lib/utils/authUtility";
import { MobileNavMenu } from "./MobileNavMenu";
import { UserDropdownMenu } from "./UserDropdownMenu";
import { ThemeSwitcher } from "@/components/theme-switcher";
import { Fragment } from "react";

export async function Navbar() {
  const user = await getUser();
  console.log("user", user);
  
  return (
    <header className="border-border bg-background/95 sticky top-0 z-50 border-b backdrop-blur-md">
      <nav>
        <Container className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2">
              <span className="bg-brand text-primary-foreground flex h-8 w-8 items-center justify-center rounded-lg font-black">
                J
              </span>
              <span className="text-foreground text-xl font-extrabold">
                جیرا
              </span>
            </Link>

            {/* <ul className="hidden items-center gap-6 lg:flex">
            {NAV_LINKS.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="inline-flex items-center gap-1 text-sm font-medium text-slate-700 transition-colors hover:text-blue-600"
                >
                  {item.label}
                  {item.hasMenu && (
                    <ChevronDown className="h-4 w-4 text-slate-400" />
                  )}
                </a>
              </li>
            ))}
          </ul> */}
          </div>

          <div className="flex items-center gap-2.5">
            {user ? (
              <Fragment>
                <ThemeSwitcher />
                <UserDropdownMenu user={user} />
              </Fragment>
            ) : (
              <div className="hidden items-center gap-2 md:flex">
                <Link
                  href="/login"
                  className={buttonVariants({ variant: "ghost", size: "sm" })}
                >
                  ورود
                </Link>
                <Link href="/signup" className={buttonVariants({ size: "sm" })}>
                  ثبت نام
                </Link>
              </div>
            )}

            <MobileNavMenu isAuthenticated={Boolean(user)} />
          </div>
        </Container>
      </nav>
    </header>
  );
}
