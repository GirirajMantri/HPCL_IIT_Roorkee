"use client";

import { Header } from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import { Lead } from "@shared/api";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    AreaChart,
    Area
} from "recharts";
import {
    Users,
    Target,
    TrendingUp,
    MapPin,
    Zap,
    CheckCircle2,
    Clock,
    BarChart3,
    Sparkles,
    Bell,
    AlertTriangle,
    ChevronRight
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
    DialogDescription,
    DialogFooter
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";

const leadTrendData = [
    { name: "Week 1", count: 12, converted: 2 },
    { name: "Week 2", count: 18, converted: 5 },
    { name: "Week 3", count: 15, converted: 4 },
    { name: "Week 4", count: 24, converted: 8 },
];

const sectorData = [
    { name: "Chemicals", value: 35 },
    { name: "Infrastructure", value: 25 },
    { name: "Manufacturing", value: 20 },
    { name: "Shipping", value: 15 },
    { name: "Others", value: 5 },
];

const productData = [
    { name: "FO", value: 120 },
    { name: "HSD", value: 95 },
    { name: "Bitumen", value: 45 },
    { name: "MTO", value: 30 },
    { name: "LDO", value: 25 },
];

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#8884d8"];

export default function Dashboard() {
    const queryClient = useQueryClient();
    const [isDiscovering, setIsDiscovering] = useState(false);
    const [signal, setSignal] = useState("");
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    const { data: leads = [], isLoading } = useQuery<Lead[]>({
        queryKey: ["/api/leads"],
    });

    const handleDiscover = async () => {
        if (!signal.trim()) return;

        setIsDiscovering(true);
        try {
            const response = await fetch("/api/leads/discover", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ signal }),
            });

            if (!response.ok) throw new Error("Discovery failed");

            const result = await response.json();
            toast.success("Intelligence Extracted!", {
                description: `New lead created for ${result.lead.company_name}`
            });

            // Refresh leads
            queryClient.invalidateQueries({ queryKey: ["/api/leads"] });
            setIsDialogOpen(false);
            setSignal("");
        } catch (error) {
            toast.error("Discovery Error", {
                description: "Failed to process market signal. Please try again."
            });
        } finally {
            setIsDiscovering(false);
        }
    };

    const totalLeads = leads.length;
    const convertedLeads = leads.filter(l => l.status === "converted").length;
    const conversionRate = totalLeads > 0 ? ((convertedLeads / totalLeads) * 100).toFixed(1) : "0.0";

    // Simulated revenue potential calculation
    const totalPotential = leads.reduce((acc, lead) => acc + (lead.score * 0.2), 0).toFixed(1);

    // Logic for stagnant leads (Smart Nudges)
    const stagnantLeads = leads.filter(l =>
        l.status === "accepted" &&
        (l.freshness.includes("week") || (parseInt(l.freshness) > 7 && l.freshness.includes("day")))
    );

    return (
        <div className="min-h-screen bg-background relative overflow-hidden">
            {/* Mesh Gradient Background */}
            <div className="absolute inset-0 -z-10 pointer-events-none">
                <div className="absolute top-0 right-[-10%] w-[60%] h-[60%] bg-primary/5 rounded-full blur-[140px]" />
                <div className="absolute bottom-[-10%] left-0 w-[50%] h-[50%] bg-secondary/5 rounded-full blur-[120px]" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[30%] h-[30%] bg-accent/5 rounded-full blur-[100px]" />
            </div>

            <Header />

            <div className="container py-12 relative">
                <div className="mb-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                    <div className="space-y-1">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest mb-2">
                            <Sparkles className="h-3 w-3" />
                            National Intelligence Command
                        </div>
                        <h1 className="text-4xl font-black tracking-tight flex items-center gap-3">
                            Executive Dashboard
                        </h1>
                        <p className="text-muted-foreground text-lg font-medium">
                            Summarizing lead discovery and conversion performance across all territories
                        </p>
                    </div>
                    <div className="flex gap-4">
                        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                            <DialogTrigger asChild>
                                <Button className="h-14 px-8 rounded-[22px] bg-primary hover:bg-primary/90 text-white font-black text-lg gap-3 shadow-2xl shadow-primary/20 hover:scale-[1.02] transition-all border-none">
                                    <Zap className="h-6 w-6 fill-white" />
                                    Discover Leads
                                </Button>
                            </DialogTrigger>
                            <DialogContent className="sm:max-w-[500px] rounded-[32px] border-white/10 bg-white/5 backdrop-blur-2xl">
                                <DialogHeader>
                                    <DialogTitle className="text-2xl font-black italic tracking-tight">Intelligence Discovery</DialogTitle>
                                    <DialogDescription className="text-muted-foreground font-medium">
                                        Paste a raw market signal (news snippet, tender alert, or company update) to extract structured industrial leads using Groq AI.
                                    </DialogDescription>
                                </DialogHeader>
                                <div className="py-6">
                                    <Textarea
                                        placeholder="e.g., 'A leading chemical manufacturer in Gujarat has announced a 500Cr expansion of their distillation unit...'"
                                        className="min-h-[150px] rounded-2xl bg-white/5 border-white/10 focus:ring-primary focus:border-primary text-md"
                                        value={signal}
                                        onChange={(e) => setSignal(e.target.value)}
                                    />
                                </div>
                                <DialogFooter>
                                    <Button
                                        className="w-full h-14 rounded-2xl bg-gradient-to-r from-primary to-secondary text-white font-black text-lg gap-2 shadow-xl"
                                        onClick={handleDiscover}
                                        disabled={isDiscovering || !signal.trim()}
                                    >
                                        {isDiscovering ? (
                                            <>
                                                <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                                Analysing Signal...
                                            </>
                                        ) : (
                                            <>
                                                <Sparkles className="h-5 w-5" />
                                                Trigger AI Extraction
                                            </>
                                        )}
                                    </Button>
                                </DialogFooter>
                            </DialogContent>
                        </Dialog>

                        <div className="group flex items-center gap-3 rounded-[20px] bg-white/5 backdrop-blur-xl border border-white/10 p-4 shadow-xl hover:bg-white/10 transition-all duration-300">
                            <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary text-primary-foreground shadow-lg group-hover:scale-110 transition-transform">
                                <Zap className="h-5 w-5 animate-pulse" />
                            </div>
                            <div>
                                <span className="text-sm font-bold block leading-none mb-1 uppercase tracking-tight">Live IQ Active</span>
                                <span className="text-[10px] text-muted-foreground font-mono uppercase opacity-70">Latency: 14ms</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Smart Nudges / Alerts */}
                {stagnantLeads.length > 0 && (
                    <div className="mb-10 animate-in fade-in slide-in-from-top-4 duration-700">
                        <div className="flex items-center gap-2 mb-4">
                            <Bell className="h-5 w-5 text-accent animate-bounce" />
                            <h2 className="text-xl font-bold tracking-tight">Intelligence Nudges</h2>
                        </div>
                        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                            {stagnantLeads.map((lead) => (
                                <div key={lead.id} className="group flex items-center gap-4 p-4 rounded-3xl bg-accent/5 border border-accent/20 backdrop-blur-md hover:bg-accent/10 transition-all">
                                    <div className="h-12 w-12 shrink-0 flex items-center justify-center rounded-2xl bg-accent/10 text-accent group-hover:scale-110 transition-transform">
                                        <AlertTriangle className="h-6 w-6" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-bold truncate">{lead.companyName}</p>
                                        <p className="text-xs text-muted-foreground">Accepted {lead.freshness} ago. No conversion recorded.</p>
                                    </div>
                                    <Link href={`/lead/${lead.id}`}>
                                        <div className="h-8 w-8 flex items-center justify-center rounded-full bg-background border border-border group-hover:bg-accent group-hover:text-accent-foreground transition-all">
                                            <ChevronRight className="h-4 w-4" />
                                        </div>
                                    </Link>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Top KPIs */}
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-10">
                    {[
                        { label: "Total Leads Discovered", value: totalLeads, icon: Target, color: "from-blue-500/10 to-blue-600/5", border: "border-blue-500/20", glow: "shadow-blue-500/5", sub: "+12.5% from last month" },
                        { label: "Conversion Rate", value: `${conversionRate}%`, icon: CheckCircle2, color: "from-success/10 to-success/5", border: "border-success/20", glow: "shadow-success/5", sub: `${convertedLeads} successful deals` },
                        { label: "Potential Revenue", value: `₹${totalPotential} Cr`, icon: TrendingUp, color: "from-secondary/10 to-secondary/5", border: "border-secondary/20", glow: "shadow-secondary/5", sub: "Aggregated market value" },
                        { label: "Active Officers", value: "428", icon: Users, color: "from-accent/10 to-accent/5", border: "border-accent/20", glow: "shadow-accent/5", sub: "Field engagement active" }
                    ].map((stat, i) => (
                        <Card key={i} className={cn(
                            "border shadow-2xl backdrop-blur-xl hover:-translate-y-1 transition-all duration-500 overflow-hidden group",
                            stat.color,
                            stat.border,
                            stat.glow
                        )}>
                            <CardContent className="pt-6 relative">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="p-3 bg-white/50 rounded-2xl shadow-sm border border-white/20 group-hover:scale-110 transition-transform duration-500">
                                        <stat.icon className="h-5 w-5 text-foreground/80" />
                                    </div>
                                    <BarChart3 className="h-8 w-8 text-black/5 absolute -right-1 -top-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                                </div>
                                <div className="space-y-1">
                                    <div className="text-3xl font-black tracking-tight">{isLoading ? "..." : stat.value}</div>
                                    <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest">{stat.label}</p>
                                </div>
                                <p className="text-[10px] font-bold text-muted-foreground/60 mt-4 uppercase tracking-tighter">
                                    {stat.sub}
                                </p>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {/* Charts Row 1 */}
                <div className="grid gap-6 md:grid-cols-2 mb-8">
                    <Card className="col-span-1 border-white/10 bg-white/5 backdrop-blur-sm shadow-xl">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <TrendingUp className="h-5 w-5 text-primary" />
                                Discovery Trend
                            </CardTitle>
                            <CardDescription>Weekly new leads vs conversions</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="h-[300px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={leadTrendData}>
                                        <defs>
                                            <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#2563eb" stopOpacity={0.3} />
                                                <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ffffff10" />
                                        <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                                        <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                                        <Tooltip contentStyle={{ backgroundColor: "#000", border: "none", borderRadius: "12px", color: "#fff" }} />
                                        <Area type="monotone" dataKey="count" stroke="#2563eb" strokeWidth={3} fillOpacity={1} fill="url(#colorCount)" name="Leads Discovered" />
                                        <Area type="monotone" dataKey="converted" stroke="#16a34a" strokeWidth={2} fillOpacity={0} name="Leads Converted" />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="col-span-1 border-white/10 bg-white/5 backdrop-blur-sm shadow-xl">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Target className="h-5 w-5 text-secondary" />
                                Sector Distribution
                            </CardTitle>
                            <CardDescription>Source industry diversity</CardDescription>
                        </CardHeader>
                        <CardContent className="flex items-center justify-center">
                            <div className="h-[300px] w-full relative">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie
                                            data={sectorData}
                                            cx="50%"
                                            cy="50%"
                                            innerRadius={80}
                                            outerRadius={105}
                                            paddingAngle={8}
                                            dataKey="value"
                                            stroke="none"
                                        >
                                            {sectorData.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                            ))}
                                        </Pie>
                                        <Tooltip />
                                    </PieChart>
                                </ResponsiveContainer>
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                                    <p className="text-3xl font-black">5</p>
                                    <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-tighter">Sectors</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Charts Row 2: Heatmap & Products */}
                <div className="grid gap-6 md:grid-cols-3">
                    <Card className="md:col-span-2 border-white/10 bg-white/5 backdrop-blur-sm shadow-xl">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <BarChart3 className="h-5 w-5 text-accent" />
                                Product Demand Insights
                            </CardTitle>
                            <CardDescription>Estimated MT volume across leads</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="h-[300px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={productData} layout="vertical">
                                        <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#ffffff10" />
                                        <XAxis type="number" hide />
                                        <YAxis dataKey="name" type="category" width={80} stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                                        <Tooltip cursor={{ fill: "rgba(255,255,255,0.05)" }} />
                                        <Bar dataKey="value" fill="currentColor" className="text-primary" radius={[0, 12, 12, 0]} barSize={32} name="Volume (MT)">
                                            {productData.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fillOpacity={1 - (index * 0.15)} />
                                            ))}
                                        </Bar>
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-white/10 bg-white/5 backdrop-blur-sm shadow-xl overflow-hidden">
                        <CardHeader className="relative">
                            <CardTitle className="flex items-center gap-2">
                                <MapPin className="h-5 w-5 text-primary" />
                                Territory Heatmap
                            </CardTitle>
                            <CardDescription>Regional signal density</CardDescription>
                            <div className="absolute -top-4 -right-4 h-24 w-24 bg-primary/10 rounded-full blur-2xl pointer-events-none" />
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-6 pt-4">
                                {[
                                    { region: "Western Zone", count: 42, color: "from-blue-500 to-blue-600", leadIds: ["3", "5"] },
                                    { region: "Southern Zone", count: 35, color: "from-emerald-500 to-emerald-600", leadIds: ["2"] },
                                    { region: "Northern Zone", count: 28, color: "from-orange-500 to-orange-600", leadIds: ["4"] },
                                    { region: "Eastern Zone", count: 18, color: "from-purple-500 to-purple-600", leadIds: ["1"] },
                                ].map((r, i) => (
                                    <div key={r.region} className="group cursor-help">
                                        <div className="flex items-center justify-between text-sm mb-2">
                                            <div className="flex items-center gap-2">
                                                <span className="font-bold tracking-tight">{r.region}</span>
                                                <div className="h-1 w-1 rounded-full bg-foreground/30" />
                                                <span className="text-[10px] uppercase font-black text-muted-foreground/60">{Math.round((r.count / 123) * 100)}% coverage</span>
                                            </div>
                                            <span className="font-black text-foreground/80">{r.count}</span>
                                        </div>
                                        <div className="h-3 w-full rounded-full bg-white/5 border border-white/5 overflow-hidden group-hover:border-white/20 transition-colors">
                                            <div className={cn("h-full bg-gradient-to-r transition-all duration-1000", r.color)} style={{ width: `${(r.count / 42) * 100}%` }} />
                                        </div>
                                        <div className="mt-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                            {r.leadIds.map(lid => (
                                                <div key={lid} className="h-1.5 w-6 rounded-full bg-foreground/10" />
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="mt-8 pt-6 border-t border-white/5">
                                <div className="flex items-center justify-between p-3 rounded-2xl bg-white/5 border border-white/10">
                                    <div className="flex items-center gap-3">
                                        <div className="h-8 w-8 rounded-xl bg-primary/20 flex items-center justify-center">
                                            <TrendingUp className="h-4 w-4 text-primary" />
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-bold text-muted-foreground uppercase">Top Performance</p>
                                            <p className="text-xs font-black">Western Territory</p>
                                        </div>
                                    </div>
                                    <ChevronRight className="h-4 w-4 text-muted-foreground" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
