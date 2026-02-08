"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { Zap, Mail, ShieldCheck, ArrowRight } from "lucide-react";
import { Header } from "@/components/Header";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [isSent, setIsSent] = useState(false);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            const { error } = await supabase.auth.signInWithOtp({
                email,
                options: {
                    emailRedirectTo: window.location.origin,
                },
            });

            if (error) throw error;

            setIsSent(true);
            toast.success("Magic link sent!", {
                description: "Check your email for the login link."
            });
        } catch (error: any) {
            toast.error("Auth error", {
                description: error.message || "Failed to send magic link"
            });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-background relative overflow-hidden flex flex-col">
            {/* Mesh Gradient Background */}
            <div className="absolute inset-0 -z-10 pointer-events-none">
                <div className="absolute top-0 right-0 w-[50%] h-[50%] bg-primary/10 rounded-full blur-[120px]" />
                <div className="absolute bottom-0 left-0 w-[50%] h-[50%] bg-secondary/10 rounded-full blur-[120px]" />
            </div>

            <Header />

            <div className="flex-1 flex items-center justify-center p-6">
                <Card className="w-full max-w-md border-white/10 bg-white/5 backdrop-blur-2xl shadow-2xl relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl pointer-events-none group-hover:bg-primary/20 transition-all" />

                    <CardHeader className="space-y-1 text-center relative">
                        <div className="mx-auto w-12 h-12 rounded-2xl bg-primary/20 flex items-center justify-center mb-4 border border-primary/20">
                            <ShieldCheck className="h-6 w-6 text-primary" />
                        </div>
                        <CardTitle className="text-3xl font-black tracking-tight">Intelligence Access</CardTitle>
                        <CardDescription className="text-muted-foreground font-medium">
                            Enter your email to receive a secure login link.
                        </CardDescription>
                    </CardHeader>

                    <CardContent className="space-y-4 relative">
                        {!isSent ? (
                            <form onSubmit={handleLogin} className="space-y-4">
                                <div className="space-y-2">
                                    <div className="relative">
                                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                        <Input
                                            type="email"
                                            placeholder="officer@hpcl.co.in"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            required
                                            className="pl-10 h-12 rounded-xl bg-white/5 border-white/10 focus:ring-primary focus:border-primary transition-all font-medium"
                                        />
                                    </div>
                                </div>
                                <Button
                                    className="w-full h-12 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-md shadow-lg shadow-primary/20 gap-2 group transition-all"
                                    disabled={isLoading}
                                >
                                    {isLoading ? "Generating Secure Link..." : "Send Magic Link"}
                                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                                </Button>
                            </form>
                        ) : (
                            <div className="text-center py-6 space-y-4 animate-in fade-in zoom-in-95 duration-500">
                                <div className="mx-auto w-16 h-16 rounded-full bg-success/20 flex items-center justify-center border border-success/30">
                                    <Zap className="h-8 w-8 text-success animate-pulse" />
                                </div>
                                <div className="space-y-2">
                                    <h3 className="text-xl font-bold">Link Dispatched</h3>
                                    <p className="text-sm text-muted-foreground leading-relaxed">
                                        We've sent a secure authentication link to <span className="text-foreground font-bold">{email}</span>.
                                        Please check your inbox (and spam folder) to proceed.
                                    </p>
                                </div>
                                <Button
                                    variant="outline"
                                    className="w-full h-10 rounded-xl"
                                    onClick={() => setIsSent(false)}
                                >
                                    Try a different email
                                </Button>
                            </div>
                        )}

                        <div className="pt-6 border-t border-white/5 flex items-center justify-center gap-2 text-[10px] font-black uppercase tracking-widest text-muted-foreground/60">
                            <Zap className="h-3 w-3" />
                            HPCL National Intelligence Network
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
