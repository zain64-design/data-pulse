import React from 'react'
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
// import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  Brain,
  BarChart3,
  LineChart,
  Gauge,
  Rocket,
  Settings,
  ShieldCheck,
  Zap,
  Database,
  Search,
  Sparkles,
  CheckCircle2,
  Mail,
  Phone,
  Globe2,
  Users,
  Building2,
  Layers,
} from "lucide-react";
import {
  ResponsiveContainer,
  LineChart as RLineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  AreaChart,
  Area,
  RadialBarChart,
  RadialBar,
} from "recharts";

const kpiData = [
  { name: "Jan", revenue: 120, forecast: 130 },
  { name: "Feb", revenue: 150, forecast: 160 },
  { name: "Mar", revenue: 180, forecast: 175 },
  { name: "Apr", revenue: 200, forecast: 210 },
  { name: "May", revenue: 220, forecast: 230 },
  { name: "Jun", revenue: 260, forecast: 255 },
];

const radialData = [{ name: "Accuracy", uv: 86, fill: "#3b82f6" }];

const FeatureCard = ({ icon: Icon, title, desc }) => (
  <Card className="rounded-2xl shadow-sm hover:shadow-md transition-shadow">
    <CardHeader className="flex flex-row items-center gap-3">
      <div className="p-2 rounded-xl bg-primary/10">
        <Icon className="h-5 w-5 text-primary" />
      </div>
      <CardTitle className="text-lg">{title}</CardTitle>
    </CardHeader>
    <CardContent className="text-sm text-muted-foreground">{desc}</CardContent>
  </Card>
);

const Stat = ({ label, value, sub }) => (
  <div className="p-5 rounded-2xl bg-white/70 dark:bg-zinc-900/70 shadow-sm">
    <div className="text-2xl font-semibold tracking-tight">{value}</div>
    <div className="text-sm text-muted-foreground">{label}</div>
    {sub && <div className="text-xs mt-1 text-emerald-600 dark:text-emerald-400">{sub}</div>}
  </div>
);

const Home = () => {
  return (
    <>
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white dark:from-zinc-950 dark:to-zinc-900 text-slate-900 dark:text-zinc-100">
          {/* Decorative background grid */}
          <div
            aria-hidden
            className="pointer-events-none fixed inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]"
          >
            <svg className="absolute inset-0 h-full w-full opacity-[0.08]" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.6" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
          </div>
    
          {/* Navbar */}
          <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-white/60 bg-white/70 dark:bg-zinc-900/70 border-b">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 grid place-items-center text-white font-black">D</div>
                <span className="font-semibold tracking-tight">DataPulse</span>
              </div>
              <nav className="hidden md:flex items-center gap-6 text-sm text-muted-foreground">
                <a href="#solutions" className="hover:text-foreground">Solutions</a>
                <a href="#industries" className="hover:text-foreground">Industries</a>
                <a href="#features" className="hover:text-foreground">Capabilities</a>
                <a href="#demo" className="hover:text-foreground">Demo</a>
                <a href="#contact" className="hover:text-foreground">Contact</a>
              </nav>
              <div className="flex items-center gap-3">
                <Button variant="ghost" className="hidden sm:inline-flex">Sign in</Button>
                <Button className="rounded-xl">Get Started</Button>
              </div>
            </div>
          </header>
    
          {/* Hero */}
          <section className="relative overflow-hidden">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Badge className="rounded-full px-3 py-1">BI + AI Solutions</Badge>
                <h1 className="mt-4 text-4xl md:text-6xl font-bold tracking-tight leading-tight">
                  Empower decisions with <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">DataPulse</span>
                </h1>
                <p className="mt-4 text-lg text-muted-foreground max-w-xl">
                  We are a business intelligence and artificial intelligence solution provider. From data strategy to advanced AI copilots, we deliver end-to-end platforms that help enterprises unlock the full potential of their data.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Button className="rounded-xl"><Rocket className="h-4 w-4 mr-2"/> Schedule a Demo</Button>
                  <Button variant="outline" className="rounded-xl"><PlayIcon/> Learn More</Button>
                </div>
                <div className="mt-8 grid grid-cols-3 md:grid-cols-4 gap-3">
                  <Stat label="Clients" value="120+" sub="Enterprises & SMBs"/>
                  <Stat label="Projects" value="300+" sub="Delivered globally"/>
                  <Stat label="Accuracy" value="90%+" sub="ML models"/>
                  <Stat label="Support" value="24/7" sub="Global coverage"/>
                </div>
              </motion.div>
    
              {/* Live KPI Preview */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
                <Card className="rounded-2xl shadow-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-xl"><LineChart className="h-5 w-5"/> Revenue vs Forecast</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-56">
                      <ResponsiveContainer width="100%" height="100%">
                        <RLineChart data={kpiData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="name" />
                          <YAxis />
                          <Tooltip />
                          <Line type="monotone" dataKey="revenue" stroke="#2563eb" strokeWidth={2} dot={false} />
                          <Line type="monotone" dataKey="forecast" stroke="#a855f7" strokeWidth={2} dot={false} />
                        </RLineChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </section>
    
          {/* Industries */}
          <section id="industries" className="py-16 bg-white/70 dark:bg-zinc-900/70 border-y">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Industries We Serve</h2>
              <p className="mt-3 text-muted-foreground max-w-2xl mx-auto">From finance to healthcare, DataPulse tailors BI and AI solutions for industry‑specific challenges.</p>
              <div className="mt-8 grid sm:grid-cols-2 md:grid-cols-3 gap-6">
                <FeatureCard icon={Building2} title="Financial Services" desc="Fraud detection, risk modeling, and customer analytics."/>
                <FeatureCard icon={Users} title="Healthcare" desc="Patient insights, predictive diagnostics, and operational efficiency."/>
                <FeatureCard icon={Layers} title="Retail & Supply Chain" desc="Demand forecasting, inventory optimization, and personalization."/>
              </div>
            </div>
          </section>
    
          {/* Solutions */}
          <section id="solutions" className="py-16 md:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="grid md:grid-cols-2 gap-10 items-start">
                <div>
                  <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Business Intelligence Solutions</h2>
                  <p className="mt-3 text-muted-foreground">Data visualization, governed metrics, and executive dashboards that drive confident decisions.</p>
                  <div className="mt-6 grid sm:grid-cols-2 gap-4">
                    <FeatureCard icon={BarChart3} title="Unified Dashboards" desc="Interactive visuals that align teams with consistent KPIs."/>
                    <FeatureCard icon={Gauge} title="Real‑time Monitoring" desc="Instant alerts on anomalies and thresholds."/>
                    <FeatureCard icon={Database} title="Seamless Data Integration" desc="From lakes to warehouses—connect in minutes."/>
                    <FeatureCard icon={ShieldCheck} title="Enterprise Security" desc="SSO, RBAC, compliance, and audit trails."/>
                  </div>
                </div>
                <div>
                  <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Artificial Intelligence Solutions</h2>
                  <p className="mt-3 text-muted-foreground">AI copilots, forecasting, and automation built to scale with your enterprise.</p>
                  <div className="mt-6 grid sm:grid-cols-2 gap-4">
                    <FeatureCard icon={Brain} title="Predictive Analytics" desc="AI pipelines that deliver accurate forecasts."/>
                    <FeatureCard icon={Search} title="Natural‑Language BI" desc="Ask questions in plain English, get verified answers."/>
                    <FeatureCard icon={Sparkles} title="Automated Insights" desc="Detect anomalies and suggest actions proactively."/>
                    <FeatureCard icon={Settings} title="MLOps & Deployment" desc="Versioning, monitoring, retraining, and CI/CD."/>
                  </div>
                </div>
              </div>
            </div>
          </section>
    
          {/* Contact */}
          <section id="contact" className="py-16">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-10 items-start">
              <div>
                <h3 className="text-3xl font-bold tracking-tight">Partner with DataPulse</h3>
                <p className="mt-2 text-muted-foreground">We deliver tailored BI and AI solutions that align with your business goals. Let’s transform your data into actionable intelligence.</p>
                <div className="mt-6 space-y-3 text-sm">
                  <div className="flex items-center gap-2"><Mail className="h-4 w-4"/> hello@datapulse.ai</div>
                  <div className="flex items-center gap-2"><Phone className="h-4 w-4"/> +1 (555) 012‑3456</div>
                  <div className="flex items-center gap-2"><Globe2 className="h-4 w-4"/> datapulse.ai</div>
                </div>
              </div>
              <Card className="rounded-2xl">
                <CardHeader>
                  <CardTitle>Contact Us</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Input placeholder="Name"/>
                  <Input placeholder="Work email" type="email"/>
                  <Input placeholder="Company"/>
                  <Textarea placeholder="Tell us about your needs"/>
                  <div className="flex items-center justify-between">
                    <div className="text-xs text-muted-foreground">By submitting, you agree to our privacy policy.</div>
                    <Button className="rounded-xl">Send</Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </section>
    
          {/* Footer */}
          <footer className="py-10">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid sm:grid-cols-2 md:grid-cols-4 gap-6 text-sm">
              <div>
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 grid place-items-center text-white font-black">D</div>
                  <span className="font-semibold tracking-tight">DataPulse</span>
                </div>
                <p className="mt-3 text-muted-foreground">A trusted BI & AI solution provider for global enterprises.</p>
              </div>
              <div>
                <div className="font-medium mb-2">Solutions</div>
                <ul className="space-y-1 text-muted-foreground">
                  <li>Business Intelligence</li>
                  <li>Artificial Intelligence</li>
                  <li>Data Integration</li>
                  <li>Analytics Automation</li>
                </ul>
              </div>
              <div>
                <div className="font-medium mb-2">Company</div>
                <ul className="space-y-1 text-muted-foreground">
                  <li>About</li>
                  <li>Careers</li>
                  <li>Security</li>
                  <li>Privacy</li>
                </ul>
              </div>
              <div>
                <div className="font-medium mb-2">Resources</div>
                <ul className="space-y-1 text-muted-foreground">
                  <li>Docs</li>
                  <li>Blog</li>
                  <li>Case Studies</li>
                  <li>Support</li>
                </ul>
              </div>
            </div>
            <div className="mt-8 text-center text-xs text-muted-foreground">© {new Date().getFullYear()} DataPulse. All rights reserved.</div>
          </footer>
        </div>
    </>
  )
}

export default Home

function PlayIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="mr-1">
      <path d="M8 5v14l11-7L8 5z" fill="currentColor" />
    </svg>
  );
}