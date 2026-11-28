// app/_component/CapabilitiesSection.tsx
import { Network, Search, Sparkles } from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { SectionHeader } from "./SectionHeader";
import { CAPABILITIES } from "./landing.data";

export function CapabilitiesSection() {
  const renderIcon = (id: string) => {
    if (id === "graph") return <Network className="w-5 h-5 text-blue-600" />;
    if (id === "search") return <Search className="w-5 h-5 text-indigo-600" />;
    return <Sparkles className="w-5 h-5 text-purple-600" />;
  };

  return (
    <section id="solutions" className="py-16 md:py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="فراتر از یک ابزار مدیریت پروژه"
          subtitle="سیستم ثبت اطلاعات خود را به سیستم اقدام تبدیل کنید."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {CAPABILITIES.map((item) => (
            <Card key={item.id} className="flex flex-col justify-between">
              <CardHeader className="space-y-3">
                <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center">
                  {renderIcon(item.id)}
                </div>
                <CardTitle className="text-lg font-bold">{item.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
              </CardContent>
              <CardFooter>
                <a
                  href={item.href}
                  className="text-sm font-bold text-blue-600 hover:text-blue-700"
                >
                  {item.cta} ←
                </a>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}