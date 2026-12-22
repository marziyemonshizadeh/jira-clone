/* eslint-disable no-unused-vars */
/* eslint-disable no-undef */
import { cn } from "@/lib/utils";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";
import { BadgeWithTooltip } from "./badge";
import { ChevronDown } from "lucide-react";

const buttonVariants = cva(
  "cursor-pointer group whitespace-nowrap focus-visible:outline-hidden inline-flex items-center justify-center has-data-[arrow=true]:justify-between whitespace-nowrap text-sm font-medium ring-offset-background transition-[color,box-shadow] disabled:pointer-events-none disabled:opacity-60 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        // blue
        primary:
          "bg-primary text-primary-foreground hover:bg-primary/90 data-[state=open]:bg-primary/90",
        // black
        mono: "bg-zinc-950 text-white dark:bg-zinc-300 dark:text-black hover:bg-zinc-950/90 dark:hover:bg-zinc-300/90 data-[state=open]:bg-zinc-950/90 dark:data-[state=open]:bg-zinc-300/90",
        // red
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90 data-[state=open]:bg-destructive/90",
        // gray
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/90 data-[state=open]:bg-secondary/90",
        outline:
          "bg-background text-accent-foreground border border-border hover:bg-accent data-[state=open]:bg-accent",
        dashed:
          "text-accent-foreground border border-input border-dashed bg-background hover:bg-accent hover:text-accent-foreground data-[state=open]:text-accent-foreground",
        ghost:
          "text-accent-foreground hover:bg-accent hover:text-accent-foreground data-[state=open]:bg-accent data-[state=open]:text-accent-foreground",
        // like disable but work
        dim: "text-muted-foreground hover:text-foreground data-[state=open]:text-foreground",

        // ========== NEW VARIANTS ==========

        // Green - Success
        success:
          "bg-[var(--color-success-accent,var(--color-green-500))] text-white hover:bg-[var(--color-success-accent,var(--color-green-600))] data-[state=open]:bg-[var(--color-success-accent,var(--color-green-600))]",

        // Yellow - Warning
        warning:
          "bg-[var(--color-warning-accent,var(--color-yellow-500))] text-white hover:bg-[var(--color-warning-accent,var(--color-yellow-600))] data-[state=open]:bg-[var(--color-warning-accent,var(--color-yellow-600))]",

        // Violet - Info
        info: "bg-[var(--color-info-accent,var(--color-violet-500))] text-white hover:bg-[var(--color-info-accent,var(--color-violet-600))] data-[state=open]:bg-[var(--color-info-accent,var(--color-violet-600))]",

        foreground: "",
        inverse: "",
      },
      appearance: {
        default: "",
        light: "",
        outline: "",
        ghost: "",
      },
      underline: {
        solid: "",
        dashed: "",
      },
      underlined: {
        solid: "",
        dashed: "",
      },
      size: {
        lg: "h-10 rounded-md px-4 text-sm gap-1.5 [&_svg:not([class*=size-])]:size-4",
        md: "h-8.5 rounded-md px-3 gap-1.5 text-[0.8125rem] leading-(--text-sm--line-height) [&_svg:not([class*=size-])]:size-4",
        sm: "h-7 rounded-md px-2.5 gap-1.25 text-xs [&_svg:not([class*=size-])]:size-3.5",
        icon: "size-8.5 rounded-md [&_svg:not([class*=size-])]:size-4 shrink-0",
      },
      autoHeight: {
        true: "",
        false: "",
      },
      shape: {
        default: "",
        circle: "rounded-full",
      },
      mode: {
        default:
          "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        icon: "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        link: "text-primary h-auto p-0 bg-transparent rounded-none hover:bg-transparent data-[state=open]:bg-transparent",
        input: `
            justify-start font-normal hover:bg-background [&_svg]:transition-colors [&_svg]:hover:text-foreground data-[state=open]:bg-background 
            focus-visible:border-ring focus-visible:outline-hidden focus-visible:ring-[3px] focus-visible:ring-ring/30 
            [[data-state=open]>&]:border-ring [[data-state=open]>&]:outline-hidden [[data-state=open]>&]:ring-[3px] 
            [[data-state=open]>&]:ring-ring/30 
            aria-invalid:border-destructive/60 aria-invalid:ring-destructive/10 dark:aria-invalid:border-destructive dark:aria-invalid:ring-destructive/20
            in-data-[invalid=true]:border-destructive/60 in-data-[invalid=true]:ring-destructive/10  dark:in-data-[invalid=true]:border-destructive dark:in-data-[invalid=true]:ring-destructive/20
          `,
      },
      placeholder: {
        true: "text-muted-foreground",
        false: "",
      },
    },
    compoundVariants: [
      // ========== ICONS OPACITY FOR DEFAULT MODE ==========
      {
        variant: "ghost",
        mode: "default",
        className:
          "[&_svg:not([role=img]):not([class*=text-]):not([class*=opacity-])]:opacity-60",
      },
      {
        variant: "outline",
        mode: "default",
        className:
          "[&_svg:not([role=img]):not([class*=text-]):not([class*=opacity-])]:opacity-60",
      },
      {
        variant: "dashed",
        mode: "default",
        className:
          "[&_svg:not([role=img]):not([class*=text-]):not([class*=opacity-])]:opacity-60",
      },
      {
        variant: "secondary",
        mode: "default",
        className:
          "[&_svg:not([role=img]):not([class*=text-]):not([class*=opacity-])]:opacity-60",
      },
      // New variants icons opacity
      {
        variant: "success",
        mode: "default",
        className:
          "[&_svg:not([role=img]):not([class*=text-]):not([class*=opacity-])]:opacity-80",
      },
      {
        variant: "warning",
        mode: "default",
        className:
          "[&_svg:not([role=img]):not([class*=text-]):not([class*=opacity-])]:opacity-80",
      },
      {
        variant: "info",
        mode: "default",
        className:
          "[&_svg:not([role=img]):not([class*=text-]):not([class*=opacity-])]:opacity-80",
      },
      // Icons opacity for input mode
      {
        variant: "outline",
        mode: "input",
        className:
          "[&_svg:not([role=img]):not([class*=text-]):not([class*=opacity-])]:opacity-60",
      },
      {
        variant: "outline",
        mode: "icon",
        className:
          "[&_svg:not([role=img]):not([class*=text-]):not([class*=opacity-])]:opacity-60",
      },

      // ========== AUTO HEIGHT ==========
      {
        size: "md",
        autoHeight: true,
        className: "h-auto min-h-8.5",
      },
      {
        size: "sm",
        autoHeight: true,
        className: "h-auto min-h-7",
      },
      {
        size: "lg",
        autoHeight: true,
        className: "h-auto min-h-10",
      },

      // ========== SHADOW SUPPORT ==========
      {
        variant: "primary",
        mode: "default",
        appearance: "default",
        className: "shadow-xs shadow-black/5",
      },
      {
        variant: "mono",
        mode: "default",
        appearance: "default",
        className: "shadow-xs shadow-black/5",
      },
      {
        variant: "secondary",
        mode: "default",
        appearance: "default",
        className: "shadow-xs shadow-black/5",
      },
      {
        variant: "outline",
        mode: "default",
        appearance: "default",
        className: "shadow-xs shadow-black/5",
      },
      {
        variant: "dashed",
        mode: "default",
        appearance: "default",
        className: "shadow-xs shadow-black/5",
      },
      {
        variant: "destructive",
        mode: "default",
        appearance: "default",
        className: "shadow-xs shadow-black/5",
      },
      // New variants shadow
      {
        variant: "success",
        mode: "default",
        appearance: "default",
        className: "shadow-xs shadow-black/5",
      },
      {
        variant: "warning",
        mode: "default",
        appearance: "default",
        className: "shadow-xs shadow-black/5",
      },
      {
        variant: "info",
        mode: "default",
        appearance: "default",
        className: "shadow-xs shadow-black/5",
      },
      // Shadow for icon mode
      {
        variant: "primary",
        mode: "icon",
        appearance: "default",
        className: "shadow-xs shadow-black/5",
      },
      {
        variant: "mono",
        mode: "icon",
        appearance: "default",
        className: "shadow-xs shadow-black/5",
      },
      {
        variant: "secondary",
        mode: "icon",
        appearance: "default",
        className: "shadow-xs shadow-black/5",
      },
      {
        variant: "outline",
        mode: "icon",
        appearance: "default",
        className: "shadow-xs shadow-black/5",
      },
      {
        variant: "dashed",
        mode: "icon",
        appearance: "default",
        className: "shadow-xs shadow-black/5",
      },
      {
        variant: "destructive",
        mode: "icon",
        appearance: "default",
        className: "shadow-xs shadow-black/5",
      },
      // New variants shadow for icon mode
      {
        variant: "success",
        mode: "icon",
        appearance: "default",
        className: "shadow-xs shadow-black/5",
      },
      {
        variant: "warning",
        mode: "icon",
        appearance: "default",
        className: "shadow-xs shadow-black/5",
      },
      {
        variant: "info",
        mode: "icon",
        appearance: "default",
        className: "shadow-xs shadow-black/5",
      },

      // ========== LINK MODES ==========
      {
        variant: "primary",
        mode: "link",
        underline: "solid",
        className:
          "font-medium text-primary hover:text-primary/90 [&_svg:not([role=img]):not([class*=text-])]:opacity-60 hover:underline hover:underline-offset-4 hover:decoration-solid",
      },
      {
        variant: "primary",
        mode: "link",
        underline: "dashed",
        className:
          "font-medium text-primary hover:text-primary/90 [&_svg:not([role=img]):not([class*=text-])]:opacity-60 hover:underline hover:underline-offset-4 hover:decoration-dashed decoration-1",
      },
      {
        variant: "primary",
        mode: "link",
        underlined: "solid",
        className:
          "font-medium text-primary hover:text-primary/90 [&_svg:not([role=img]):not([class*=text-])]:opacity-60 underline underline-offset-4 decoration-solid",
      },
      {
        variant: "primary",
        mode: "link",
        underlined: "dashed",
        className:
          "font-medium text-primary hover:text-primary/90 [&_svg:not([role=img]):not([class*=text-])]:opacity-60 underline underline-offset-4 decoration-dashed decoration-1",
      },
      // Success link
      {
        variant: "success",
        mode: "link",
        underline: "solid",
        className:
          "font-medium text-[var(--color-success-accent,var(--color-green-500))] hover:text-[var(--color-success-accent,var(--color-green-600))] [&_svg:not([role=img]):not([class*=text-])]:opacity-60 hover:underline hover:underline-offset-4 hover:decoration-solid",
      },
      {
        variant: "success",
        mode: "link",
        underline: "dashed",
        className:
          "font-medium text-[var(--color-success-accent,var(--color-green-500))] hover:text-[var(--color-success-accent,var(--color-green-600))] [&_svg:not([role=img]):not([class*=text-])]:opacity-60 hover:underline hover:underline-offset-4 hover:decoration-dashed decoration-1",
      },
      // Warning link
      {
        variant: "warning",
        mode: "link",
        underline: "solid",
        className:
          "font-medium text-[var(--color-warning-accent,var(--color-yellow-500))] hover:text-[var(--color-warning-accent,var(--color-yellow-600))] [&_svg:not([role=img]):not([class*=text-])]:opacity-60 hover:underline hover:underline-offset-4 hover:decoration-solid",
      },
      {
        variant: "warning",
        mode: "link",
        underline: "dashed",
        className:
          "font-medium text-[var(--color-warning-accent,var(--color-yellow-500))] hover:text-[var(--color-warning-accent,var(--color-yellow-600))] [&_svg:not([role=img]):not([class*=text-])]:opacity-60 hover:underline hover:underline-offset-4 hover:decoration-dashed decoration-1",
      },
      // Info link
      {
        variant: "info",
        mode: "link",
        underline: "solid",
        className:
          "font-medium text-[var(--color-info-accent,var(--color-violet-500))] hover:text-[var(--color-info-accent,var(--color-violet-600))] [&_svg:not([role=img]):not([class*=text-])]:opacity-60 hover:underline hover:underline-offset-4 hover:decoration-solid",
      },
      {
        variant: "info",
        mode: "link",
        underline: "dashed",
        className:
          "font-medium text-[var(--color-info-accent,var(--color-violet-500))] hover:text-[var(--color-info-accent,var(--color-violet-600))] [&_svg:not([role=img]):not([class*=text-])]:opacity-60 hover:underline hover:underline-offset-4 hover:decoration-dashed decoration-1",
      },
      {
        variant: "inverse",
        mode: "link",
        underline: "solid",
        className:
          "font-medium text-inherit [&_svg:not([role=img]):not([class*=text-])]:opacity-60 hover:underline hover:underline-offset-4 hover:decoration-solid",
      },
      {
        variant: "inverse",
        mode: "link",
        underline: "dashed",
        className:
          "font-medium text-inherit [&_svg:not([role=img]):not([class*=text-])]:opacity-60 hover:underline hover:underline-offset-4 hover:decoration-dashed decoration-1",
      },
      {
        variant: "inverse",
        mode: "link",
        underlined: "solid",
        className:
          "font-medium text-inherit [&_svg:not([role=img]):not([class*=text-])]:opacity-60 underline underline-offset-4 decoration-solid",
      },
      {
        variant: "inverse",
        mode: "link",
        underlined: "dashed",
        className:
          "font-medium text-inherit [&_svg:not([role=img]):not([class*=text-])]:opacity-60 underline underline-offset-4 decoration-dashed decoration-1",
      },
      {
        variant: "foreground",
        mode: "link",
        underline: "solid",
        className:
          "font-medium text-foreground [&_svg:not([role=img]):not([class*=text-])]:opacity-60 hover:underline hover:underline-offset-4 hover:decoration-solid",
      },
      {
        variant: "foreground",
        mode: "link",
        underline: "dashed",
        className:
          "font-medium text-foreground [&_svg:not([role=img]):not([class*=text-])]:opacity-60 hover:underline hover:underline-offset-4 hover:decoration-dashed decoration-1",
      },
      {
        variant: "foreground",
        mode: "link",
        underlined: "solid",
        className:
          "font-medium text-foreground [&_svg:not([role=img]):not([class*=text-])]:opacity-60 underline underline-offset-4 decoration-solid",
      },
      {
        variant: "foreground",
        mode: "link",
        underlined: "dashed",
        className:
          "font-medium text-foreground [&_svg:not([role=img]):not([class*=text-])]:opacity-60 underline underline-offset-4 decoration-dashed decoration-1",
      },

      // ========== GHOST APPEARANCE ==========
      {
        variant: "primary",
        appearance: "ghost",
        className:
          "bg-transparent text-primary/90 hover:bg-primary/5 data-[state=open]:bg-primary/5",
      },
      {
        variant: "destructive",
        appearance: "ghost",
        className:
          "bg-transparent text-destructive/90 hover:bg-destructive/5 data-[state=open]:bg-destructive/5",
      },
      {
        variant: "ghost",
        mode: "icon",
        className: "text-muted-foreground",
      },
      // New variants ghost appearance
      {
        variant: "success",
        appearance: "ghost",
        className:
          "bg-transparent text-[var(--color-success-accent,var(--color-green-500))] hover:bg-[var(--color-success-soft,var(--color-green-100))] dark:hover:bg-[var(--color-success-soft,var(--color-green-950))] data-[state=open]:bg-[var(--color-success-soft,var(--color-green-100))] dark:data-[state=open]:bg-[var(--color-success-soft,var(--color-green-950))]",
      },
      {
        variant: "warning",
        appearance: "ghost",
        className:
          "bg-transparent text-[var(--color-warning-accent,var(--color-yellow-500))] hover:bg-[var(--color-warning-soft,var(--color-yellow-100))] dark:hover:bg-[var(--color-warning-soft,var(--color-yellow-950))] data-[state=open]:bg-[var(--color-warning-soft,var(--color-yellow-100))] dark:data-[state=open]:bg-[var(--color-warning-soft,var(--color-yellow-950))]",
      },
      {
        variant: "info",
        appearance: "ghost",
        className:
          "bg-transparent text-[var(--color-info-accent,var(--color-violet-500))] hover:bg-[var(--color-info-soft,var(--color-violet-100))] dark:hover:bg-[var(--color-info-soft,var(--color-violet-950))] data-[state=open]:bg-[var(--color-info-soft,var(--color-violet-100))] dark:data-[state=open]:bg-[var(--color-info-soft,var(--color-violet-950))]",
      },

      // ========== LIGHT APPEARANCE ==========
      {
        variant: "primary",
        appearance: "light",
        className:
          "text-[var(--color-primary-accent,var(--color-blue-700))] bg-[var(--color-primary-soft,var(--color-blue-50))] dark:bg-[var(--color-primary-soft,var(--color-blue-950))] dark:text-[var(--color-primary-soft,var(--color-blue-600))] hover:bg-[var(--color-primary-soft,var(--color-blue-100))] dark:hover:bg-[var(--color-primary-soft,var(--color-blue-900))] data-[state=open]:bg-[var(--color-primary-soft,var(--color-blue-100))] dark:data-[state=open]:bg-[var(--color-primary-soft,var(--color-blue-900))]",
      },
      {
        variant: "secondary",
        appearance: "light",
        className:
          "bg-secondary dark:bg-secondary/50 text-secondary-foreground",
      },
      {
        variant: "destructive",
        appearance: "light",
        className:
          "text-[var(--color-destructive-accent,var(--color-red-700))] bg-[var(--color-destructive-soft,var(--color-red-50))] dark:bg-[var(--color-destructive-soft,var(--color-red-950))] dark:text-[var(--color-destructive-soft,var(--color-red-600))] hover:bg-[var(--color-destructive-soft,var(--color-red-100))] dark:hover:bg-[var(--color-destructive-soft,var(--color-red-900))] data-[state=open]:bg-[var(--color-destructive-soft,var(--color-red-100))] dark:data-[state=open]:bg-[var(--color-destructive-soft,var(--color-red-900))]",
      },
      // New variants light appearance
      {
        variant: "success",
        appearance: "light",
        className:
          "text-[var(--color-success-accent,var(--color-green-800))] bg-[var(--color-success-soft,var(--color-green-100))] dark:bg-[var(--color-success-soft,var(--color-green-950))] dark:text-[var(--color-success-soft,var(--color-green-600))] hover:bg-[var(--color-success-soft,var(--color-green-200))] dark:hover:bg-[var(--color-success-soft,var(--color-green-900))] data-[state=open]:bg-[var(--color-success-soft,var(--color-green-200))] dark:data-[state=open]:bg-[var(--color-success-soft,var(--color-green-900))]",
      },
      {
        variant: "warning",
        appearance: "light",
        className:
          "text-[var(--color-warning-accent,var(--color-yellow-700))] bg-[var(--color-warning-soft,var(--color-yellow-100))] dark:bg-[var(--color-warning-soft,var(--color-yellow-950))] dark:text-[var(--color-warning-soft,var(--color-yellow-600))] hover:bg-[var(--color-warning-soft,var(--color-yellow-200))] dark:hover:bg-[var(--color-warning-soft,var(--color-yellow-900))] data-[state=open]:bg-[var(--color-warning-soft,var(--color-yellow-200))] dark:data-[state=open]:bg-[var(--color-warning-soft,var(--color-yellow-900))]",
      },
      {
        variant: "info",
        appearance: "light",
        className:
          "text-[var(--color-info-accent,var(--color-violet-700))] bg-[var(--color-info-soft,var(--color-violet-100))] dark:bg-[var(--color-info-soft,var(--color-violet-950))] dark:text-[var(--color-info-soft,var(--color-violet-400))] hover:bg-[var(--color-info-soft,var(--color-violet-200))] dark:hover:bg-[var(--color-info-soft,var(--color-violet-900))] data-[state=open]:bg-[var(--color-info-soft,var(--color-violet-200))] dark:data-[state=open]:bg-[var(--color-info-soft,var(--color-violet-900))]",
      },

      // ========== OUTLINE APPEARANCE ==========
      {
        variant: "primary",
        appearance: "outline",
        className:
          "text-[var(--color-primary-accent,var(--color-blue-700))] border-[var(--color-primary-soft,var(--color-blue-100))] bg-[var(--color-primary-soft,var(--color-blue-50))] dark:bg-[var(--color-primary-soft,var(--color-blue-950))] dark:border-[var(--color-primary-soft,var(--color-blue-900))] dark:text-[var(--color-primary-soft,var(--color-blue-600))] hover:bg-[var(--color-primary-soft,var(--color-blue-100))] dark:hover:bg-[var(--color-primary-soft,var(--color-blue-900))]",
      },
      {
        variant: "destructive",
        appearance: "outline",
        className:
          "text-[var(--color-destructive-accent,var(--color-red-700))] border-[var(--color-destructive-soft,var(--color-red-100))] bg-[var(--color-destructive-soft,var(--color-red-50))] dark:bg-[var(--color-destructive-soft,var(--color-red-950))] dark:border-[var(--color-destructive-soft,var(--color-red-900))] dark:text-[var(--color-destructive-soft,var(--color-red-600))] hover:bg-[var(--color-destructive-soft,var(--color-red-100))] dark:hover:bg-[var(--color-destructive-soft,var(--color-red-900))]",
      },
      // New variants outline appearance
      {
        variant: "success",
        appearance: "outline",
        className:
          "text-[var(--color-success-accent,var(--color-green-700))] border-[var(--color-success-soft,var(--color-green-200))] bg-[var(--color-success-soft,var(--color-green-50))] dark:bg-[var(--color-success-soft,var(--color-green-950))] dark:border-[var(--color-success-soft,var(--color-green-900))] dark:text-[var(--color-success-soft,var(--color-green-600))] hover:bg-[var(--color-success-soft,var(--color-green-100))] dark:hover:bg-[var(--color-success-soft,var(--color-green-900))]",
      },
      {
        variant: "warning",
        appearance: "outline",
        className:
          "text-[var(--color-warning-accent,var(--color-yellow-700))] border-[var(--color-warning-soft,var(--color-yellow-200))] bg-[var(--color-warning-soft,var(--color-yellow-50))] dark:bg-[var(--color-warning-soft,var(--color-yellow-950))] dark:border-[var(--color-warning-soft,var(--color-yellow-900))] dark:text-[var(--color-warning-soft,var(--color-yellow-600))] hover:bg-[var(--color-warning-soft,var(--color-yellow-100))] dark:hover:bg-[var(--color-warning-soft,var(--color-yellow-900))]",
      },
      {
        variant: "info",
        appearance: "outline",
        className:
          "text-[var(--color-info-accent,var(--color-violet-700))] border-[var(--color-info-soft,var(--color-violet-100))] bg-[var(--color-info-soft,var(--color-violet-50))] dark:bg-[var(--color-info-soft,var(--color-violet-950))] dark:border-[var(--color-info-soft,var(--color-violet-900))] dark:text-[var(--color-info-soft,var(--color-violet-400))] hover:bg-[var(--color-info-soft,var(--color-violet-100))] dark:hover:bg-[var(--color-info-soft,var(--color-violet-900))]",
      },

      // ========== SIZE ==========
      {
        size: "sm",
        mode: "icon",
        className: "w-7 h-7 p-0 [[&_svg:not([class*=size-])]:size-3.5",
      },
      {
        size: "md",
        mode: "icon",
        className: "w-8.5 h-8.5 p-0 [&_svg:not([class*=size-])]:size-4",
      },
      {
        size: "icon",
        className: "w-8.5 h-8.5 p-0 [&_svg:not([class*=size-])]:size-4",
      },
      {
        size: "lg",
        mode: "icon",
        className: "w-10 h-10 p-0 [&_svg:not([class*=size-])]:size-4",
      },

      // ========== INPUT MODE ==========
      {
        mode: "input",
        placeholder: true,
        variant: "outline",
        className: "font-normal text-muted-foreground",
      },
      {
        mode: "input",
        variant: "outline",
        size: "sm",
        className: "gap-1.25",
      },
      {
        mode: "input",
        variant: "outline",
        size: "md",
        className: "gap-1.5",
      },
      {
        mode: "input",
        variant: "outline",
        size: "lg",
        className: "gap-1.5",
      },
    ],
    defaultVariants: {
      variant: "primary",
      mode: "default",
      size: "md",
      shape: "default",
      appearance: "default",
    },
  },
);

type ButtonVariantProps = VariantProps<typeof buttonVariants>;

interface ButtonProps
  extends Omit<ComponentPropsWithoutRef<"button">, "size" | "color">,
    ButtonVariantProps {
  selected?: boolean;
  asChild?: boolean;
  placeholder?: boolean;
  tooltipMsg?: ReactNode;
}

function Button({
  className,
  selected,
  variant,
  shape,
  appearance,
  mode,
  size,
  autoHeight,
  underlined,
  underline,
  asChild = false,
  placeholder = false,
  tooltipMsg,
  ...props
}: ButtonProps) {
  const Comp: ElementType = asChild ? Slot : "button";
  return (
    <BadgeWithTooltip tooltipMsg={tooltipMsg}>
      <Comp
        data-slot="button"
        className={cn(
          buttonVariants({
            variant,
            size,
            shape,
            appearance,
            mode,
            autoHeight,
            placeholder,
            underlined,
            underline,
            className,
          }),
          asChild && props.disabled && "pointer-events-none opacity-50",
        )}
        {...(selected && { "data-state": "open" })}
        {...props}
      />
    </BadgeWithTooltip>
  );
}

interface ButtonArrowProps extends ComponentPropsWithoutRef<"svg"> {
  icon?: ElementType;
}

function ButtonArrow({
  icon: Icon = ChevronDown,
  className,
  ...props
}: ButtonArrowProps) {
  return (
    <Icon
      data-slot="button-arrow"
      className={cn("ms-auto -me-1", className)}
      {...props}
    />
  );
}

export { Button, ButtonArrow, buttonVariants };
export type { ButtonProps, ButtonArrowProps, ButtonVariantProps };