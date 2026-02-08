"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { Header } from "@/components/Header";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function NotFound() {
    const pathname = usePathname();

    useEffect(() => {
        console.error(
            "404 Error: User attempted to access non-existent route:",
            pathname,
        );
    }, [pathname]);

    return (
        <div className="min-h-screen bg-background relative overflow-hidden">
            {/* Mesh Gradient Background */}
            <div className="absolute inset-0 -z-10 pointer-events-none">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] bg-primary/10 rounded-full blur-[140px]" />
            </div>

            <Header />
            <div className="min-h-screen flex items-center justify-center relative">
                <div className="text-center px-4 animate-in fade-in zoom-in duration-700">
                    <div className="mb-6 inline-flex h-24 w-24 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <h1 className="text-6xl font-black italic">404</h1>
                    </div>
                    <h2 className="text-3xl font-black tracking-tight mb-2 uppercase tracking-widest">Signal Lost in Transit</h2>
                    <p className="text-lg text-muted-foreground mb-10 max-w-md mx-auto leading-relaxed">
                        The intelligent route you're looking for doesn't exist or has been re-routed by the command center.
                    </p>
                    <Link href="/">
                        <Button size="xl" className="h-14 px-10 rounded-2xl text-lg font-black shadow-2xl shadow-primary/20 hover:shadow-primary/40 hover:-translate-y-1 transition-all">
                            Return to Command Center
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    );
}
