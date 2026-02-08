"use client";

import { Header } from "@/components/Header";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    LineChart,
    Line,
    Legend
} from "recharts";
import {
    History,
    Activity,
    Timer,
    BarChart3,
    CalendarDays,
    Sparkles
} from "lucide-react";

const performanceData = [
    { name: "Jan", discovery: 85, conversion: 15 },
    { name: "Feb", discovery: 120, conversion: 22 },
    { name: "Mar", discovery: 150, conversion: 35 },
    { name: "Apr", discovery: 140, conversion: 30 },
    { name: "May", discovery: 190, conversion: 45 },
    { name: "Jun", discovery: 210, conversion: 52 },
];

const officerPerformance = [
    { name: "Rajesh K.", leads: 84, score: 92 },
    { name: "Priya S.", leads: 72, score: 88 },
    { name: "Vikram P.", leads: 65, score: 85 },
    { name: "Rakesh S.", leads: 58, score: 79 },
    { name: "Sanjay M.", leads: 42, score: 94 },
];

export default function Analytics() {
    return (
        <div className="min-h-screen bg-background relative overflow-hidden">
            {/* Mesh Gradient Background */}
            <div className="absolute inset-0 -z-10 pointer-events-none">
                <div className="absolute top-0 right-[-10%] w-[60%] h-[60%] bg-primary/5 rounded-full blur-[140px]" />
                <div className="absolute bottom-[-10%] left-0 w-[50%] h-[50%] bg-secondary/5 rounded-full blur-[120px]" />
            </div>

            <Header />

            <div className="container py-12 relative">
                <div className="mb-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                    <div className="space-y-1">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-xs font-bold uppercase tracking-widest mb-2">
                            <Sparkles className="h-3 w-3" />
                            Intelligence Performance Matrix
                        </div>
                        <h1 className="text-4xl font-black tracking-tight">Strategic Insights</h1>
                        <p className="text-muted-foreground text-lg font-medium">
                            Granular lead performance metrics and organizational discovery trends
                        </p>
                    </div>
                </div>

                {/* Analytics Top Cards */}
                <div className="grid gap-6 md:grid-cols-3 mb-10">
                    {[
                        { label: "Avg. Lead Score", value: "88.4", icon: Activity, sub: "+4.2% from previous quarter", color: "text-primary" },
                        { label: "Avg. Response Time", value: "1.8 Days", icon: Timer, sub: "Target: 2.0 days (Achieved ✅)", color: "text-amber-500" },
                        { label: "Data Integrity", value: "99.8%", icon: History, sub: "Verified against 12 signal sources", color: "text-success" }
                    ].map((stat, i) => (
                        <Card key={i} className="border-white/10 bg-white/5 backdrop-blur-sm shadow-xl hover:-translate-y-1 transition-all duration-300">
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-black uppercase tracking-widest text-muted-foreground">{stat.label}</CardTitle>
                                <stat.icon className={`h-5 w-5 ${stat.color} animate-pulse`} />
                            </CardHeader>
                            <CardContent>
                                <div className="text-3xl font-black italic tracking-tight">{stat.value}</div>
                                <p className="text-[10px] font-bold text-muted-foreground/60 mt-2 uppercase tracking-tighter">
                                    {stat.sub}
                                </p>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {/* Discovery over time */}
                <Card className="mb-10 border-white/10 bg-white/5 backdrop-blur-sm shadow-xl">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <BarChart3 className="h-5 w-5 text-primary" />
                            Discovery vs Conversion Cycle
                        </CardTitle>
                        <CardDescription>Monthly growth in AI-detected leads and subsequent sales conversions</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[400px] w-full mt-4">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={performanceData}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ffffff10" />
                                    <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                                    <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                                    <Tooltip contentStyle={{ backgroundColor: "#000", border: "none", borderRadius: "12px", color: "#fff" }} />
                                    <Legend wrapperStyle={{ paddingTop: "20px" }} />
                                    <Line type="monotone" dataKey="discovery" stroke="#2563eb" strokeWidth={4} name="New Leaded IQ" dot={{ r: 4, fill: "#2563eb", strokeWidth: 2 }} activeDot={{ r: 8 }} />
                                    <Line type="monotone" dataKey="conversion" stroke="#10b981" strokeWidth={4} name="Sales Conversions" dot={{ r: 4, fill: "#10b981", strokeWidth: 2 }} activeDot={{ r: 8 }} />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>

                {/* Bottom Row */}
                <div className="grid gap-8 md:grid-cols-2">
                    <Card className="border-white/10 bg-white/5 backdrop-blur-sm shadow-xl">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <BarChart3 className="h-5 w-5 text-secondary" />
                                Territory Officer Performance
                            </CardTitle>
                            <CardDescription>Top performing officers by lead engagement and quality score</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="h-[300px] w-full mt-4">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={officerPerformance}>
                                        <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#ffffff10" />
                                        <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                                        <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                                        <Tooltip cursor={{ fill: "rgba(255,255,255,0.05)" }} />
                                        <Bar dataKey="leads" fill="#3b82f6" name="Leads Contacted" radius={[8, 8, 0, 0]} />
                                        <Bar dataKey="score" fill="#93c5fd" name="Success Probability" radius={[8, 8, 0, 0]} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-white/10 bg-white/5 backdrop-blur-sm shadow-xl">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <History className="h-5 w-5 text-accent" />
                                Audit & Compliance Journal
                            </CardTitle>
                            <CardDescription>Real-time automated system activities and signal integrity logs</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4 pt-2">
                                {[
                                    { event: "Ingestion Engine Sync", time: "10 mins ago", status: "Success", icon: CalendarDays },
                                    { event: "Entity Resolution (340 nodes)", time: "1 hour ago", status: "Success", icon: Activity },
                                    { event: "Product Inference Model Retrain", time: "4 hours ago", status: "In Progress", icon: History },
                                    { event: "Notification Dispatch (WhatsApp)", time: "6 hours ago", status: "Success", icon: Timer },
                                ].map((log, i) => (
                                    <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all group">
                                        <div className="flex items-center gap-4">
                                            <div className="rounded-xl bg-primary/10 p-2 group-hover:scale-110 transition-transform">
                                                <log.icon className="h-4 w-4 text-primary" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-black italic tracking-tight">{log.event}</p>
                                                <p className="text-[10px] font-bold text-muted-foreground/60 uppercase">{log.time}</p>
                                            </div>
                                        </div>
                                        <Badge variant="outline" className={`text-[10px] font-black uppercase tracking-widest border-none ${log.status === "Success" ? "text-success bg-success/10" : "text-amber-500 bg-amber-500/10"}`}>
                                            {log.status}
                                        </Badge>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
