import { Header } from "@/components/Header";
import { Button } from "@/components/ui/button";
import { ArrowLeft, MessageCircle } from "lucide-react";
import Link from "next/link";

interface PlaceholderPageProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  backLink?: string;
  backLinkText?: string;
}

export function PlaceholderPage({
  title,
  description,
  icon,
  backLink = "/",
  backLinkText = "Back to Home",
}: PlaceholderPageProps) {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container py-8 md:py-16">
        <Link
          href={backLink}
          className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 mb-8 group"
        >
          <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
          {backLinkText}
        </Link>

        <div className="mx-auto max-w-2xl rounded-[32px] border border-border bg-card/50 backdrop-blur-xl p-12 text-center shadow-2xl">
          <div className="mb-6 flex justify-center text-primary animate-bounce">
            {icon}
          </div>

          <h1 className="mb-4 text-3xl font-black tracking-tight">{title}</h1>

          <p className="mb-8 text-lg text-muted-foreground leading-relaxed">{description}</p>

          <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link href="/">
              <Button variant="outline" className="rounded-xl px-8 h-12 font-bold">Go to Command Center</Button>
            </Link>
            <Link href="/leads">
              <Button className="rounded-xl px-8 h-12 font-bold shadow-lg shadow-primary/20">View Active Leads</Button>
            </Link>
          </div>

          <div className="mt-8 border-t border-border pt-8 grayscale opacity-50">
            <p className="mb-4 text-sm font-bold uppercase tracking-widest text-muted-foreground">
              Module Under Construction
            </p>
            <p className="text-xs font-medium">
              Intelligence algorithms are being calibrated for this view.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
