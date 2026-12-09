// app/_component/CapabilitiesSection.tsx
import { Network, Search, Sparkles } from "lucide-react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "./SectionHeader";
import { CAPABILITIES } from "./landing.data";

export function CapabilitiesSection() {
  const renderIcon = (id: string) => {
    if (id === "graph") return <Network className="h-5 w-5 text-blue-600" />;
    if (id === "search") return <Search className="h-5 w-5 text-indigo-600" />;
    return <Sparkles className="h-5 w-5 text-purple-600" />;
  };

  return (
    <section id="solutions" className="bg-slate-50 py-16 md:py-24">
      <Container>
        <SectionHeader
          title="فراتر از یک ابزار مدیریت پروژه"
          subtitle="سیستم ثبت اطلاعات خود را به سیستم اقدام تبدیل کنید."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
          {CAPABILITIES.map((item) => (
            <Card key={item.id} className="flex flex-col justify-between">
              <CardHeader className="space-y-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100">
                  {renderIcon(item.id)}
                </div>
                <CardTitle className="text-lg font-bold">
                  {item.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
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
      </Container>
    </section>
  );
}
