// app/_component/landing.data.ts
import {
    NavLinkItem,
    AiTabItem,
    KanbanCardItem,
    CapabilityItem,
    UpdateItem,
  } from "./landing.types";
  
  export const NAV_LINKS: NavLinkItem[] = [
    { label: "ویژگی‌ها", href: "#features", hasMenu: true },
    { label: "راهکارها", href: "#solutions", hasMenu: true },
    { label: "راهنماها", href: "#updates", hasMenu: true },
    { label: "قالب‌ها", href: "#templates" },
    { label: "تعرفه‌ها", href: "#pricing" },
  ];
  
  export const TRUSTED_LOGOS = [
    "DATABRICKS",
    "Canva",
    "reddit",
    "CISCO",
    "Dropbox",
    "ROBLOX",
  ];
  
  export const AI_AGENTS = [
    "Claude",
    "Cursor",
    "Codex",
    "GitHub Copilot",
    "MCP Agents",
  ];
  
  export const AI_TABS: AiTabItem[] = [
    {
      id: "embed",
      title: "ایجنت‌ها را در جریان کاری فعلی خود ادغام کنید",
      description:
        "وظایف را مستقیماً از جیرا به ایجنت‌های کدنویسی بسپارید یا از طریق MCP و CLI زمینه پروژه را به ابزارهای هوش مصنوعی منتقل کنید.",
      badge: "ایجنت تریاژ جیرا",
      command: "jira triage --issue=CORE-402 --assign-agent",
      status: "در انتظار تایید • ۲ دقیقه پیش",
    },
    {
      id: "cli",
      title: "رابط خط فرمان گراف تیمی (Teamwork Graph CLI)",
      description:
        "دسترسی ترمینال به گراف تیمی را در اختیار ایجنت‌ها قرار دهید تا با زمینه کامل از تحلیل به اجرا برسند.",
      badge: "Teamwork Graph CLI",
      command: "jira graph context --sprint=current",
      status: "متصل به مخزن کد و مستندات",
    },
    {
      id: "governance",
      title: "هوش مصنوعی را با مسئولیت‌پذیری مقیاس دهید",
      description:
        "با گزارش‌های ممیزی دقیق کنترل را حفظ کنید تا تیم‌ها و ایجنت‌ها هم‌زمان و در یک مسیر حرکت کنند.",
      badge: "گزارش ممیزی (Audit Trail)",
      command: "jira audit verify --agents=all",
      status: "تایید شده توسط مدیر سیستم",
    },
  ];
  
  export const KANBAN_COLUMNS: Array<{
    key: KanbanCardItem["column"];
    label: string;
  }> = [
    { key: "todo", label: "انجام نشده" },
    { key: "design", label: "در حال طراحی" },
    { key: "dev", label: "در حال توسعه" },
    { key: "done", label: "تکمیل شده" },
  ];
  
  export const KANBAN_CARDS: KanbanCardItem[] = [
    {
      id: "1",
      key: "BSC-365",
      title: "طراحی بنرهای صفحه فرود کمپین تابستانه",
      column: "design",
      owner: "تیم طراحی",
      agent: "ایجنت فیگما",
    },
    {
      id: "2",
      key: "BSC-454",
      title: "پیاده‌سازی مسیریابی پارامترهای UTM",
      column: "dev",
      owner: "تیم فنی",
    },
    {
      id: "3",
      key: "BSC-852",
      title: "ساخت کامپوننت تعاملی پیش‌نمایش محصول",
      column: "dev",
      owner: "سارا",
      agent: "ایجنت Claude",
    },
    {
      id: "4",
      key: "BSC-358",
      title: "تولید محتوای شبکه‌های اجتماعی روز انتشار",
      column: "done",
      owner: "تیم مارکتینگ",
    },
  ];
  
  export const CAPABILITIES: CapabilityItem[] = [
    {
      id: "graph",
      title: "گراف تیمی (Teamwork Graph)",
      description:
        "زمینه بهتر با توکن کمتر. گراف دانشی تیم را به کل ابزارهای خود متصل کنید و از طریق MCP در اختیار هوش مصنوعی بگذارید.",
      cta: "بررسی گراف تیمی",
      href: "#graph",
    },
    {
      id: "search",
      title: "جستجوی هوشمند یکپارچه",
      description:
        "با یک نوار جستجو، هر اطلاعاتی را در جیرا، کانفلوئنس و ابزارهای متصل پیدا کنید و پاسخ دقیق بگیرید.",
      cta: "مشاهده جستجوی هوشمند",
      href: "#search",
    },
    {
      id: "rovo",
      title: "دستیار هوشمند Rovo",
      description:
        "هم‌تیمی‌های هوشمندی که برای تحقیق، پیش‌نویس و انجام کارها در کنار شما و مستقیماً داخل جیرا آماده هستند.",
      cta: "آشنایی با Rovo",
      href: "#rovo",
    },
  ];
  
  export const LATEST_UPDATES: UpdateItem[] = [
    {
      id: "u1",
      tag: "ویدیو",
      title: "نسخه بهاره: معرفی ایجنت‌های هوشمند در جیرا",
      cta: "تماشای ویدیو",
      toneClass: "bg-blue-600",
    },
    {
      id: "u2",
      tag: "ویدیو",
      title: "Rovo در عمل: چگونه زمینه و ایجنت‌ها کار را پیش می‌برند",
      cta: "تماشای ویدیو",
      toneClass: "bg-emerald-800",
    },
    {
      id: "u3",
      tag: "گزارش",
      title: "گزارش وضعیت تیم‌ها ۲۰۲۶: جلوگیری از پراکندگی ابزارهای هوش مصنوعی",
      cta: "مطالعه گزارش",
      toneClass: "bg-amber-700",
    },
    {
      id: "u4",
      tag: "کتاب الکترونیکی",
      title: "سازمان‌های ایجنت‌محور: تحول در شیوه کار تیم‌ها",
      cta: "دریافت کتاب",
      toneClass: "bg-purple-700",
    },
  ];