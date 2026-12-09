import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { getUser } from "@/lib/utils/authUtility";
import { MobileNavMenu } from "./MobileNavMenu";
import { UserDropdownMenu } from "./UserDropdownMenu";

export async function Navbar() {
  const user = await getUser();

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-md">
      <nav>
        <Container className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 font-black text-white">
                J
              </span>
              <span className="text-xl font-extrabold text-slate-900">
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
              <UserDropdownMenu user={user} />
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
