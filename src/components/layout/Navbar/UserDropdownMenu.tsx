"use client";

import { useState, useTransition, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { LogOut, Moon, UserCircle } from "lucide-react";

import { logout } from "@/lib/actions/authAction";
import { DEFAULT_USER_AVATAR } from "@/lib/services/constants";
import { cn } from "@/lib/utils";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Switch } from "@/components/ui/switch";

export interface UserDropdownUser {
  _id?: string;
  userName: string;
  email: string;
  image?: string | null;
}

export interface UserDropdownMenuProps {
  user: UserDropdownUser | null;
  trigger?: ReactNode;
}

export function UserDropdownMenu({ user, trigger }: UserDropdownMenuProps) {
  const { resolvedTheme, setTheme } = useTheme();
  const pathname = usePathname();
  const router = useRouter();
  const [logoutDialogOpen, setLogoutDialogOpen] = useState(false);
  const [logoutError, setLogoutError] = useState<string | null>(null);
  const [isLoggingOut, startLogoutTransition] = useTransition();

  if (!user) {
    return null;
  }

  const displayName = user.userName?.trim() || "کاربر";
  const displayEmail = user.email;
  const avatarSrc = user.image || DEFAULT_USER_AVATAR;
  const fallbackInitial = displayName.charAt(0).toUpperCase();
  const isProfileActive = pathname === "/profile";

  const handleThemeToggle = (checked: boolean) => {
    setTheme(checked ? "dark" : "light");
  };

  const handleConfirmLogout = () => {
    setLogoutError(null);
    startLogoutTransition(async () => {
      try {
        const result = await logout();
        if (!result.success) {
          setLogoutError(
            typeof result.message === "string"
              ? result.message
              : "خروج از حساب کاربری انجام نشد. لطفاً دوباره تلاش کنید.",
          );
          return;
        }

        setLogoutDialogOpen(false);
        if (pathname !== "/") {
          router.replace("/");
        }
        router.refresh();
      } catch {
        setLogoutError(
          "خروج از حساب کاربری انجام نشد. لطفاً دوباره تلاش کنید.",
        );
      }
    });
  };

  const handleLogoutDialogOpenChange = (open: boolean) => {
    if (isLoggingOut) {
      return;
    }
    if (!open) {
      setLogoutError(null);
    }
    setLogoutDialogOpen(open);
  };

  const defaultTrigger = (
    <Avatar className="size-9 border-2 border-blue-500 p-0.5">
      <AvatarImage src={avatarSrc} alt={displayName} />
      <AvatarFallback>{fallbackInitial}</AvatarFallback>
    </Avatar>
  );

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger
          aria-label="منوی حساب کاربری"
          className="focus-visible:ring-ring shrink-0 cursor-pointer rounded-full outline-none focus-visible:ring-2"
        >
          {trigger ?? defaultTrigger}
        </DropdownMenuTrigger>

        <DropdownMenuContent
          className="w-64"
          side="bottom"
          align="end"
          dir="rtl"
        >
          <div className="flex items-center gap-2.5 p-3">
            <Avatar className="size-9 shrink-0 border-2 border-blue-500 p-0.5">
              <AvatarImage src={avatarSrc} alt={displayName} />
              <AvatarFallback>{fallbackInitial}</AvatarFallback>
            </Avatar>

            <div className="flex min-w-0 flex-col">
              <Link
                href="/profile"
                className="text-foreground hover:text-primary truncate text-sm font-semibold"
              >
                {displayName}
              </Link>
              <a
                href={`mailto:${displayEmail}`}
                dir="ltr"
                className="text-muted-foreground hover:text-primary truncate text-right text-xs"
              >
                {displayEmail}
              </a>
            </div>
          </div>

          <DropdownMenuSeparator className="my-2" />

          <DropdownMenuItem
            render={
              <Link
                href="/profile"
                aria-current={isProfileActive ? "page" : undefined}
              />
            }
            className={cn(
              "flex cursor-pointer items-center gap-2",
              isProfileActive && "text-primary focus:text-primary",
            )}
          >
            <UserCircle
              aria-hidden="true"
              className={cn(isProfileActive && "text-primary")}
            />
            پروفایل من
          </DropdownMenuItem>

          <DropdownMenuItem
            render={
              <Link
                href="/dashboard/boards"
                aria-current={isProfileActive ? "page" : undefined}
              />
            }
            className={cn(
              "flex cursor-pointer items-center gap-2",
              isProfileActive && "text-primary focus:text-primary",
            )}
          >
            <UserCircle
              aria-hidden="true"
              className={cn(isProfileActive && "text-primary")}
            />
            boardهای من
          </DropdownMenuItem>

          <DropdownMenuItem
            className="flex items-center gap-2"
            closeOnClick={false}
          >
            <Moon aria-hidden="true" />
            <div className="flex grow items-center justify-between gap-2">
              <span>تغییر تم</span>
              <Switch
                size="sm"
                aria-label="تغییر تم"
                checked={resolvedTheme === "dark"}
                onCheckedChange={handleThemeToggle}
              />
            </div>
          </DropdownMenuItem>

          <DropdownMenuSeparator className="my-2" />

          <DropdownMenuItem
            variant="destructive"
            className="mb-1 h-auto min-h-8 cursor-pointer gap-3 rounded-md px-3 py-2"
            onClick={() => {
              setLogoutError(null);
              setLogoutDialogOpen(true);
            }}
          >
            <LogOut aria-hidden="true" className="size-4" />
            خروج
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <AlertDialog
        open={logoutDialogOpen}
        onOpenChange={handleLogoutDialogOpenChange}
      >
        <AlertDialogContent dir="rtl">
          <AlertDialogHeader>
            <AlertDialogTitle>خروج از حساب کاربری</AlertDialogTitle>
            <AlertDialogDescription>
              آیا می‌خواهید از حساب کاربری خود خارج شوید؟
            </AlertDialogDescription>
          </AlertDialogHeader>
          {logoutError && (
            <div
              role="alert"
              className="bg-destructive/10 text-destructive rounded-md px-3 py-2 text-sm"
            >
              {logoutError}
            </div>
          )}
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isLoggingOut}>
              انصراف
            </AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              disabled={isLoggingOut}
              onClick={handleConfirmLogout}
            >
              {isLoggingOut ? "در حال خروج..." : "خروج"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
