"use client";

import { Header } from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    ArrowLeft,
    Phone,
    Mail,
    Calendar,
    Search,
    MapPin,
    Zap,
    ExternalLink,
    Target,
    Brain,
    CheckCircle2,
    Building2,
    Copy,
    AlertTriangle,
    ShieldCheck,
    Clock,
    TrendingUp,
    MessageSquare,
    XCircle,
    Sparkles,
} from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { LeadDetail as LeadDetailType, LeadStatus } from "@shared/api";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export default function LeadDetail() {
    const params = useParams();
    const id = params?.id;
    const queryClient = useQueryClient();
    const [copied, setCopied] = useState(false);

    const { data: lead, isLoading, isError } = useQuery<LeadDetailType>({
        queryKey: [`/api/leads/${id}`],
        queryFn: async () => {
            const response = await fetch(`/api/leads/${id}`);
            if (!response.ok) {
                throw new Error("Failed to fetch lead details");
            }
            return response.json();
        },
        enabled: !!id,
    });

    const updateStatusMutation = useMutation({
        mutationFn: async (status: LeadStatus) => {
            const response = await fetch(`/api/leads/${id}/status`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ status }),
            });
            if (!response.ok) {
                throw new Error("Failed to update status");
            }
            return response.json();
        },
        onSuccess: (updatedLead, variables) => {
            queryClient.setQueryData([`/api/leads/${id}`], updatedLead);
            queryClient.invalidateQueries({ queryKey: ["/api/leads"] });
            toast.success(`Status updated to ${variables}`);

            if (variables === "converted") {
                toast.info("AI Feedback Loop Triggered", {
                    description: "Conversion signal sent to Inference Engine for model weight calibration."
                });
            }
        },
        onError: () => {
            toast.error("Failed to update lead status");
        }
    });

    const copyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    if (isLoading) {
        return (
            <div className="min-h-screen bg-background">
                <Header />
                <div className="container py-8 space-y-8">
                    <Skeleton className="h-10 w-1/4" />
                    <div className="flex flex-col gap-4 sm:flex-row">
                        <div className="flex-1 space-y-4">
                            <Skeleton className="h-12 w-3/4" />
                            <Skeleton className="h-20 w-full" />
                        </div>
                        <Skeleton className="h-64 w-full sm:w-80" />
                    </div>
                </div>
            </div>
        );
    }

    if (isError || !lead) {
        return (
            <div className="min-h-screen bg-background">
                <Header />
                <div className="container py-8 text-center text-destructive">
                    Failed to load lead details. Please try again later.
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background relative overflow-hidden">
            {/* Mesh Gradient Background */}
            <div className="absolute inset-0 -z-10 pointer-events-none">
                <div className="absolute top-0 right-0 w-[50%] h-[50%] bg-primary/5 rounded-full blur-[120px]" />
                <div className="absolute bottom-0 left-0 w-[50%] h-[50%] bg-secondary/5 rounded-full blur-[120px]" />
            </div>

            <Header />

            <div className="container py-8 relative">
                {/* Back Button */}
                <Link
                    href="/leads"
                    className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 mb-6 group transition-all"
                >
                    <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
                    Back to Leads Registry
                </Link>

                {/* Header Section */}
                <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex-1">
                        <h1 className="text-4xl font-black tracking-tight mb-2 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
                            {lead.companyName}
                        </h1>
                        <p className="text-muted-foreground text-lg mb-4 leading-relaxed max-w-2xl">{lead.description}</p>
                        <div>
                            <div className="flex flex-wrap gap-2 mb-4">
                                <Badge variant="outline" className="text-primary border-primary/20 bg-primary/5 font-bold px-3 py-1">
                                    {lead.industry}
                                </Badge>
                                <Badge variant="outline" className="text-muted-foreground bg-muted/20 font-medium px-3 py-1">
                                    {lead.subIndustry}
                                </Badge>
                            </div>
                            <div className="flex flex-wrap gap-6 text-sm text-muted-foreground font-mono">
                                {lead.cin && (
                                    <div className="flex items-center gap-2 bg-muted/30 px-3 py-1.5 rounded-xl border border-border/50">
                                        <span className="font-bold text-[10px] uppercase opacity-60">CIN</span>
                                        <span className="font-bold uppercase">{lead.cin}</span>
                                        <Button variant="ghost" size="icon" className="h-4 w-4 hover:bg-transparent" onClick={() => copyToClipboard(lead.cin!)}>
                                            <Copy className="h-3 w-3" />
                                        </Button>
                                    </div>
                                )}
                                {lead.gst && (
                                    <div className="flex items-center gap-2 bg-muted/30 px-3 py-1.5 rounded-xl border border-border/50">
                                        <span className="font-bold text-[10px] uppercase opacity-60">GSTN</span>
                                        <span className="font-bold uppercase">{lead.gst}</span>
                                        <Button variant="ghost" size="icon" className="h-4 w-4 hover:bg-transparent" onClick={() => copyToClipboard(lead.gst!)}>
                                            <Copy className="h-3 w-3" />
                                        </Button>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Score Card */}
                    <Card className="w-full sm:w-80 border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl pointer-events-none group-hover:bg-primary/20 transition-all" />
                        <CardContent className="pt-6 relative">
                            <div className="mb-6">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Lead IQ Score</span>
                                    <span className="text-4xl font-black text-primary italic">
                                        {lead.inference?.score}
                                    </span>
                                </div>
                                <div className="h-2.5 w-full overflow-hidden rounded-full bg-border shadow-inner">
                                    <div
                                        className="h-full bg-gradient-to-r from-primary via-secondary to-accent animate-pulse"
                                        style={{ width: `${lead.inference?.score}%` }}
                                    />
                                </div>
                            </div>

                            <div className="space-y-4">
                                <div className="flex items-center justify-between p-3 rounded-2xl bg-white/5 border border-white/10">
                                    <div className="flex items-center gap-2">
                                        <ShieldCheck className="h-4 w-4 text-primary" />
                                        <span className="text-xs font-bold uppercase tracking-tight text-muted-foreground">Confidence</span>
                                    </div>
                                    <span className="text-sm font-black">{Math.round((lead.inference?.confidence || 0) * 100)}%</span>
                                </div>
                                <div className="flex items-center justify-between p-3 rounded-2xl bg-white/5 border border-white/10">
                                    <div className="flex items-center gap-2">
                                        <MapPin className="h-4 w-4 text-secondary" />
                                        <span className="text-xs font-bold uppercase tracking-tight text-muted-foreground">Territory</span>
                                    </div>
                                    <span className="text-sm font-black truncate max-w-[120px]">{lead.leads?.territory}</span>
                                </div>
                                <div className="flex items-center justify-between p-3 rounded-2xl bg-white/5 border border-white/10">
                                    <div className="flex items-center gap-2">
                                        <Clock className="h-4 w-4 text-accent" />
                                        <span className="text-xs font-bold uppercase tracking-tight text-muted-foreground">Status</span>
                                    </div>
                                    <Badge className="bg-accent text-accent-foreground uppercase text-[10px] font-black tracking-widest px-2 py-0.5">
                                        {lead.leads?.status}
                                    </Badge>
                                </div>
                            </div>

                            <div className="flex gap-2 mt-8">
                                <Button
                                    size="sm"
                                    variant="outline"
                                    className="flex-1 rounded-xl h-10 font-bold border-border/50 hover:bg-primary/5 hover:text-primary transition-all gap-2"
                                    onClick={() => toast.info(`Initiating call to ${lead.companyName} procurement office...`)}
                                >
                                    <Phone className="h-4 w-4" />
                                    Call
                                </Button>
                                <Button
                                    size="sm"
                                    variant="outline"
                                    className="flex-1 rounded-xl h-10 font-bold border-border/50 hover:bg-secondary/5 hover:text-secondary transition-all gap-2"
                                    onClick={() => toast.info(`Drafting HPCL product proposal for ${lead.companyName}...`)}
                                >
                                    <Mail className="h-4 w-4" />
                                    Email
                                </Button>
                            </div>

                            <div className="mt-4 space-y-3">
                                {lead.status === "new" && (
                                    <div className="flex gap-2">
                                        <Button
                                            className="flex-1 h-12 rounded-2xl bg-success hover:bg-success/90 text-white font-bold gap-2 shadow-lg shadow-success/20 transition-all border-none"
                                            onClick={() => updateStatusMutation.mutate("accepted")}
                                            disabled={updateStatusMutation.isPending}
                                        >
                                            <CheckCircle2 className="h-5 w-5" />
                                            Accept Lead
                                        </Button>
                                        <Button
                                            variant="outline"
                                            className="flex-1 h-12 rounded-2xl text-destructive border-destructive/30 hover:bg-destructive/10 font-bold gap-2 transition-all"
                                            onClick={() => updateStatusMutation.mutate("rejected")}
                                            disabled={updateStatusMutation.isPending}
                                        >
                                            <XCircle className="h-5 w-5" />
                                            Reject
                                        </Button>
                                    </div>
                                )}

                                {lead.status === "accepted" && (
                                    <Button
                                        className="w-full h-14 rounded-2xl bg-gradient-to-r from-success to-emerald-600 hover:shadow-xl hover:shadow-success/20 text-white font-black text-lg gap-3 transition-all border-none"
                                        onClick={() => updateStatusMutation.mutate("converted")}
                                        disabled={updateStatusMutation.isPending}
                                    >
                                        <CheckCircle2 className="h-6 w-6" />
                                        {updateStatusMutation.isPending ? "Updating Registry..." : "Mark as Converted"}
                                    </Button>
                                )}

                                {lead.status === "converted" && (
                                    <div className="p-4 rounded-2xl bg-success/10 border border-success/20 text-center animate-in zoom-in-95 duration-500">
                                        <p className="text-sm font-black text-success flex items-center justify-center gap-2 uppercase tracking-widest">
                                            <CheckCircle2 className="h-5 w-5" />
                                            Sale Successfully Logged
                                        </p>
                                    </div>
                                )}

                                {lead.status === "rejected" && (
                                    <div className="p-4 rounded-2xl bg-destructive/10 border border-destructive/20 text-center animate-in zoom-in-95 duration-500">
                                        <p className="text-sm font-black text-destructive uppercase tracking-widest">
                                            Opportunity Diverted
                                        </p>
                                        <Button
                                            variant="link"
                                            className="text-xs h-auto p-0 mt-2 font-bold opacity-70 hover:opacity-100"
                                            onClick={() => updateStatusMutation.mutate("new")}
                                        >
                                            Restore to Active Queue
                                        </Button>
                                    </div>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Main Content Grid */}
                <div className="grid gap-8 lg:grid-cols-3">
                    {/* Left Column */}
                    <div className="space-y-6 lg:col-span-2">
                        {/* Inference Engine */}
                        <Card className="border-white/10 bg-white/5 backdrop-blur-xl shadow-xl overflow-hidden group">
                            <CardHeader className="relative">
                                <CardTitle className="flex items-center gap-3">
                                    <div className="p-2 rounded-xl bg-primary/20 text-primary group-hover:scale-110 transition-transform">
                                        <Brain className="h-6 w-6" />
                                    </div>
                                    <div className="space-y-0.5">
                                        <span className="text-lg font-black tracking-tight">AI Inference Studio</span>
                                        <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest">Dynamic Need Prediction</p>
                                    </div>
                                </CardTitle>
                                <div className="absolute top-0 right-0 h-32 w-32 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
                            </CardHeader>
                            <CardContent className="space-y-8">
                                {lead.inference?.uncertaintyFlag && (
                                    <div className="rounded-2xl bg-warning/10 p-4 border border-warning/20 flex items-start gap-3 animate-pulse">
                                        <AlertTriangle className="h-5 w-5 text-warning shrink-0 mt-0.5" />
                                        <div>
                                            <p className="text-sm font-black text-warning uppercase">High Uncertainty Alert</p>
                                            <p className="text-xs text-muted-foreground font-medium">Initial web signals contain conflicting data. Onsite territory verification is strongly recommended before official engagement.</p>
                                        </div>
                                    </div>
                                )}

                                <div>
                                    <div className="flex items-center gap-2 mb-4">
                                        <TrendingUp className="h-4 w-4 text-primary" />
                                        <h3 className="text-sm font-black uppercase tracking-widest">Inference Reasoning</h3>
                                    </div>
                                    <ul className="space-y-3">
                                        {lead.inference?.reasoning?.map((reason, idx) => (
                                            <li key={idx} className="flex items-start gap-3 text-sm p-3 rounded-2xl bg-muted/30 border border-border/50 hover:bg-muted/50 transition-colors">
                                                <CheckCircle2 className="h-4 w-4 text-success shrink-0 mt-0.5" />
                                                <span className="font-medium text-foreground/90 leading-tight">{reason}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="border-t border-white/10 pt-8">
                                    <div className="flex items-center gap-2 mb-6">
                                        <Target className="h-4 w-4 text-secondary" />
                                        <h3 className="text-sm font-black uppercase tracking-widest">Top Product Predictions</h3>
                                    </div>
                                    <div className="grid gap-4 sm:grid-cols-2">
                                        {lead.inference?.topProducts?.map((product) => (
                                            <div key={product.name} className="relative rounded-2xl bg-gradient-to-br from-white/10 to-transparent p-5 border border-white/10 shadow-lg group/item hover:border-primary/50 transition-all">
                                                <div className="flex items-start justify-between mb-3">
                                                    <div className="space-y-0.5">
                                                        <p className="font-black text-lg italic tracking-tight">{product.name}</p>
                                                        <p className="text-[10px] text-muted-foreground uppercase font-bold">HPCL Portfolio</p>
                                                    </div>
                                                    <Badge variant="secondary" className="bg-primary/20 text-primary border-none font-black px-2 py-0.5 rounded-lg">
                                                        {product.confidence}% IQ
                                                    </Badge>
                                                </div>
                                                <p className="text-xs text-muted-foreground font-medium leading-relaxed italic">
                                                    "{product.reason}"
                                                </p>
                                                <div className="absolute bottom-2 right-2 h-1 w-12 bg-primary/20 rounded-full" />
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Competitive Landscape */}
                        <Card className={cn(
                            "border-l-8 border-white/5 bg-white/5 backdrop-blur-xl shadow-xl transition-all duration-700",
                            lead.leads?.competitorRisk === "High" ? "border-l-destructive/50" :
                                lead.leads?.competitorRisk === "Medium" ? "border-l-amber-500/50" : "border-l-blue-500/50"
                        )}>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-3">
                                    <div className="p-2 rounded-xl bg-muted text-foreground">
                                        <ShieldCheck className="h-6 w-6" />
                                    </div>
                                    <div className="space-y-0.5">
                                        <span className="text-lg font-black tracking-tight">Competitive Intelligence</span>
                                        <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest">Risk & Presence Tracking</p>
                                    </div>
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/10 shadow-inner">
                                    <div className="space-y-1">
                                        <p className="text-xs font-black uppercase text-muted-foreground tracking-tighter">Market Threat Level</p>
                                        <p className="text-lg font-black italic tracking-tight">{lead.leads?.competitorRisk === "High" ? "CRITICAL CHALLENGE" : lead.leads?.competitorRisk === "Medium" ? "MODERATE CHALLENGE" : "LOW BARRIER"}</p>
                                    </div>
                                    <Badge
                                        variant={lead.leads?.competitorRisk === "High" ? "destructive" : "secondary"}
                                        className={cn(
                                            "text-sm px-4 py-1.5 font-black uppercase tracking-widest rounded-xl shadow-lg",
                                            lead.leads?.competitorRisk === "Medium" && "bg-amber-500 text-white border-none",
                                            lead.leads?.competitorRisk === "Low" && "bg-blue-500 text-white border-none"
                                        )}
                                    >
                                        {lead.leads?.competitorRisk} Risk
                                    </Badge>
                                </div>

                                {lead.leads?.activeCompetitors && lead.leads.activeCompetitors.length > 0 ? (
                                    <div className="space-y-4">
                                        <div className="flex items-center gap-2">
                                            <AlertTriangle className="h-4 w-4 text-destructive/70" />
                                            <p className="text-xs font-black uppercase text-muted-foreground tracking-widest">Detected Rivals in Territory</p>
                                        </div>
                                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                            {lead.leads.activeCompetitors.map(comp => (
                                                <div key={comp} className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all group/comp">
                                                    <div className="h-2 w-2 rounded-full bg-destructive/50 animate-pulse group-hover/comp:bg-destructive" />
                                                    <span className="text-sm font-black italic tracking-tight">{comp}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ) : (
                                    <div className="p-8 rounded-[32px] bg-success/5 border border-success/20 text-center relative overflow-hidden group">
                                        <div className="absolute inset-0 bg-gradient-to-br from-success/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                                        <Sparkles className="h-8 w-8 text-success/30 mx-auto mb-3 animate-pulse" />
                                        <p className="text-md font-black text-success/80 uppercase tracking-widest italic">Clear Sky Strategic Advantage</p>
                                        <p className="text-xs text-muted-foreground mt-2 font-medium">No external refinery signals detected within proximity. High conversion probability.</p>
                                    </div>
                                )}
                            </CardContent>
                        </Card>

                        {/* Operating Facilities */}
                        <Card className="border-white/10 bg-white/5 backdrop-blur-xl shadow-xl overflow-hidden group">
                            <CardHeader className="relative">
                                <CardTitle className="flex items-center gap-3">
                                    <div className="p-2 rounded-xl bg-secondary/20 text-secondary group-hover:scale-110 transition-transform">
                                        <Building2 className="h-6 w-6" />
                                    </div>
                                    <div className="space-y-0.5">
                                        <span className="text-lg font-black tracking-tight">Industrial Footprint</span>
                                        <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest">Verified Infrastructure</p>
                                    </div>
                                </CardTitle>
                                <div className="absolute top-0 right-0 h-32 w-32 bg-secondary/5 rounded-full blur-3xl pointer-events-none" />
                            </CardHeader>
                            <CardContent>
                                <div className="grid gap-4 sm:grid-cols-2">
                                    {lead.facilities?.map((facility) => (
                                        <div
                                            key={facility.name}
                                            className="group/facility relative rounded-[28px] border border-white/10 bg-white/5 p-6 hover:bg-white/10 hover:border-white/20 transition-all duration-500"
                                        >
                                            <div className="flex items-start justify-between mb-4">
                                                <div className="space-y-1">
                                                    <p className="font-black text-lg italic tracking-tight group-hover/facility:text-primary transition-colors">{facility.name}</p>
                                                    <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-lg bg-white/5 border border-white/5 w-fit">
                                                        <MapPin className="h-3 w-3 text-muted-foreground" />
                                                        <span className="text-[10px] font-bold uppercase tracking-tighter text-muted-foreground">{facility.location}</span>
                                                    </div>
                                                </div>
                                                <Badge variant="outline" className="text-[9px] uppercase font-black px-2 py-0.5 rounded-lg bg-background/50 border-white/10">
                                                    {facility.type}
                                                </Badge>
                                            </div>
                                            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/5">
                                                <div>
                                                    <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest mb-1">Capacity</p>
                                                    <p className="text-sm font-bold italic">{facility.capacity}</p>
                                                </div>
                                                <div>
                                                    <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest mb-1">Product Utility</p>
                                                    <p className="text-sm font-bold italic truncate">{facility.products}</p>
                                                </div>
                                            </div>
                                            <div className="absolute -bottom-2 -right-2 h-12 w-12 bg-white/5 rounded-tl-3xl opacity-0 group-hover/facility:opacity-100 transition-opacity" />
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>

                        {/* Web Signals */}
                        <Card className="border-white/10 bg-white/5 backdrop-blur-xl shadow-xl overflow-hidden group">
                            <CardHeader className="relative border-b border-white/10 pb-6">
                                <CardTitle className="flex items-center gap-3">
                                    <div className="p-2 rounded-xl bg-accent/20 text-accent group-hover:scale-110 transition-transform">
                                        <Zap className="h-6 w-6" />
                                    </div>
                                    <div className="space-y-0.5">
                                        <span className="text-lg font-black tracking-tight">Discovery Timeline</span>
                                        <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest">Digital Procurement Signals</p>
                                    </div>
                                </CardTitle>
                                <div className="absolute top-0 right-0 h-32 w-32 bg-accent/5 rounded-full blur-3xl pointer-events-none" />
                            </CardHeader>
                            <CardContent className="pt-8">
                                <div className="space-y-6">
                                    {lead.signals?.map((signal) => (
                                        <div
                                            key={signal.id}
                                            className="group/signal relative pl-6 border-l-2 border-border/50 hover:border-accent transition-colors pb-6 last:pb-0"
                                        >
                                            <div className="absolute -left-[9px] top-0 h-4 w-4 rounded-full bg-background border-2 border-border group-hover/signal:border-accent transition-colors" />
                                            <div className="flex items-start justify-between mb-2">
                                                <div className="flex-1">
                                                    <div className="flex items-center gap-3 mb-2">
                                                        <p className="font-black text-md italic tracking-tight">{signal.title}</p>
                                                        <Badge
                                                            variant={
                                                                signal.relevance === "Critical"
                                                                    ? "default"
                                                                    : "secondary"
                                                            }
                                                            className={cn(
                                                                "text-[9px] uppercase font-black tracking-widest px-2 py-0.5 rounded-lg",
                                                                signal.relevance === "Critical" ? "bg-accent text-accent-foreground" : "bg-white/10 text-muted-foreground"
                                                            )}
                                                        >
                                                            {signal.relevance}
                                                        </Badge>
                                                    </div>
                                                    <div className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-tight text-muted-foreground/60">
                                                        <span className="flex items-center gap-1"><ExternalLink className="h-3 w-3" /> {signal.source}</span>
                                                        <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {signal.date}</span>
                                                    </div>
                                                </div>
                                                <Button
                                                    size="sm"
                                                    variant="ghost"
                                                    className="h-10 w-10 p-0 rounded-2xl hover:bg-accent/10 hover:text-accent transition-all"
                                                >
                                                    <ExternalLink className="h-5 w-5" />
                                                </Button>
                                            </div>
                                            <p className="text-sm text-muted-foreground font-medium leading-relaxed italic">
                                                "{signal.content}"
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Right Column */}
                    <div className="space-y-6">
                        {/* Lead Scoring Details */}
                        <Card className="border-white/10 bg-white/5 backdrop-blur-xl shadow-xl">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-3">
                                    <Target className="h-5 w-5 text-primary" />
                                    <span className="text-lg font-black tracking-tight">Scoring Radar</span>
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                {[
                                    { label: "Intent Strength", value: lead.leads?.intent, desc: "Explicit tender vs News", color: "text-primary" },
                                    { label: "Signal Freshness", value: lead.leads?.freshness, desc: "Temporal relevance", color: "text-secondary" },
                                    { label: "Company Size", value: lead.leads?.size, desc: "Volume potential proxy", color: "text-accent" },
                                    { label: "Geo Proximity", value: lead.leads?.proximity, desc: "Distance to DSRO", color: "text-primary" }
                                ].map((item, i) => (
                                    <div key={i} className="group p-3 rounded-2xl bg-white/5 border border-white/5 hover:border-white/20 transition-all">
                                        <div className="flex items-center justify-between mb-1">
                                            <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">{item.label}</p>
                                            <Badge variant="outline" className={cn("text-[10px] uppercase font-black border-none px-0", item.color)}>{item.value}</Badge>
                                        </div>
                                        <p className="text-[10px] text-muted-foreground/60 font-bold uppercase tracking-tight">
                                            {item.desc}
                                        </p>
                                    </div>
                                ))}

                                <div className="pt-6 border-t border-white/10 space-y-5">
                                    <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest text-center">Inference Weight Breakdown</p>
                                    <div className="space-y-4">
                                        {[
                                            { label: "Explicit Intent", weight: 40, score: 95 },
                                            { label: "Temporal Signal", weight: 30, score: 80 },
                                            { label: "Geospatial Data", weight: 30, score: 90 }
                                        ].map((bar, i) => (
                                            <div key={i} className="space-y-1.5">
                                                <div className="flex justify-between items-end">
                                                    <span className="text-[10px] font-bold uppercase text-foreground/80">{bar.label} <span className="text-muted-foreground/50">({bar.weight}%)</span></span>
                                                    <span className="text-xs font-black italic">{bar.score}/100</span>
                                                </div>
                                                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
                                                    <div className="h-full bg-primary" style={{ width: `${bar.score}%` }} />
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Market Estimation */}
                        <Card className="border-white/10 bg-white/5 backdrop-blur-xl shadow-xl overflow-hidden relative">
                            <div className="absolute top-0 right-0 h-24 w-24 bg-secondary/10 rounded-full blur-2xl" />
                            <CardHeader>
                                <CardTitle className="flex items-center gap-3">
                                    <TrendingUp className="h-5 w-5 text-secondary" />
                                    <span className="text-lg font-black tracking-tight">Market Outlook</span>
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="space-y-1 p-4 rounded-2xl bg-white/5 border border-white/5">
                                    <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">Annual Consumption</p>
                                    <p className="text-xl font-black italic tracking-tight">{lead.estimations?.annualConsumption}</p>
                                </div>

                                <div className="space-y-1 p-4 rounded-2xl bg-white/5 border border-white/5">
                                    <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">Market Potential</p>
                                    <p className="text-xl font-black italic tracking-tight text-secondary">{lead.estimations?.marketPotential}</p>
                                </div>

                                <div className="space-y-1 p-4 rounded-2xl bg-white/5 border border-white/5">
                                    <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">Buying Cycle Phase</p>
                                    <p className="text-lg font-black italic tracking-tight">{lead.estimations?.buyingCycle}</p>
                                </div>

                                <div className="pt-4 border-t border-white/10">
                                    <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest mb-3">Key Stakeholders</p>
                                    <p className="text-sm font-medium italic text-foreground/80 leading-relaxed">
                                        "{lead.estimations?.decisionMakers}"
                                    </p>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Next Best Action */}
                        <Card className="border-primary/50 bg-primary/5 backdrop-blur-xl shadow-2xl relative overflow-hidden group">
                            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent pointer-events-none" />
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2 text-lg font-black italic">
                                    <Zap className="h-5 w-5 text-primary animate-pulse" />
                                    Intelligence Protocol
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-6 relative">
                                <p className="text-sm font-bold italic leading-relaxed text-foreground/90">
                                    "{lead.leads?.nextBestAction}"
                                </p>
                                <div className="flex gap-2">
                                    <Button size="sm" className="flex-1 h-12 rounded-2xl bg-background border-primary/20 hover:bg-primary/5 text-primary font-black gap-2 transition-all" variant="outline" onClick={() => toast.info("Scheduling meeting...")}>
                                        <Calendar className="h-4 w-4" />
                                        EXECUTE ACTION
                                    </Button>
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        className="h-12 w-12 rounded-2xl border-primary/20 hover:bg-primary/5"
                                        onClick={() => copyToClipboard(lead.leads?.nextBestAction || "")}
                                    >
                                        <Copy className="h-5 w-5" />
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Source Registry */}
                        <Card className="border-white/10 bg-white/5 backdrop-blur-xl shadow-xl overflow-hidden group">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-3">
                                    <div className="p-2 rounded-xl bg-success/20 text-success">
                                        <ShieldCheck className="h-6 w-6" />
                                    </div>
                                    <div className="space-y-0.5">
                                        <span className="text-lg font-black tracking-tight">Trust Registry</span>
                                        <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest">Origin Verification</p>
                                    </div>
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="rounded-2xl bg-white/5 p-4 border border-white/5 group-hover:border-success/30 transition-all">
                                    <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest mb-1">Source Domain</p>
                                    <p className="font-black italic tracking-tight text-md">{lead.sourceRegistry?.domain}</p>
                                    <div className="flex gap-2 mt-3">
                                        <Badge variant="secondary" className="bg-success/20 text-success border-none text-[9px] font-black uppercase tracking-widest">
                                            {lead.sourceRegistry?.type}
                                        </Badge>
                                        <Badge variant="outline" className="text-[9px] font-black uppercase tracking-widest border-white/10">
                                            Verified
                                        </Badge>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="p-3 rounded-2xl bg-white/5 border border-white/5">
                                        <p className="text-[10px] font-black uppercase text-muted-foreground tracking-tighter mb-1">IQ Trust</p>
                                        <p className="text-xl font-black italic tracking-tight text-primary">{lead.sourceRegistry?.trustScore}%</p>
                                    </div>
                                    <div className="p-3 rounded-2xl bg-white/5 border border-white/5">
                                        <p className="text-[10px] font-black uppercase text-muted-foreground tracking-tighter mb-1">IQ Recurse</p>
                                        <p className="text-sm font-black italic tracking-tight mt-1">{lead.sourceRegistry?.crawlFrequency}</p>
                                    </div>
                                </div>

                                <div className="pt-4 border-t border-white/10">
                                    <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest mb-2 text-center">Registry Synchronization</p>
                                    <div className="flex items-center justify-center gap-2 text-[10px] font-black uppercase tracking-widest text-muted-foreground/60">
                                        <div className="h-1.5 w-1.5 rounded-full bg-success animate-pulse" />
                                        {lead.sourceRegistry?.lastSync ? new Date(lead.sourceRegistry.lastSync).toLocaleString() : "CRAWL PENDING..."}
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
}
