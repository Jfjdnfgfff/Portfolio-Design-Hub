import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { ArrowLeft, Github, Instagram, Linkedin, CheckCircle2, Lock, LogOut, Phone, User, FileText, Calendar, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import {
  useCreateContact,
  useListContacts,
  getGetContactStatsQueryKey,
  getListContactsQueryKey,
} from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";
import { useQueryClient } from "@tanstack/react-query";

const ADMIN_PASSWORD = "admin2024";
const SESSION_KEY = "portfolio_admin_auth";

// ─── Admin Modal ──────────────────────────────────────────────────────────────

function AdminModal({ onClose }: { onClose: () => void }) {
  const [authed, setAuthed] = useState(() => sessionStorage.getItem(SESSION_KEY) === "1");
  const [pw, setPw] = useState("");
  const [err, setErr] = useState(false);

  function login(e: React.FormEvent) {
    e.preventDefault();
    if (pw === ADMIN_PASSWORD) {
      sessionStorage.setItem(SESSION_KEY, "1");
      setAuthed(true);
    } else {
      setErr(true);
      setPw("");
    }
  }

  function logout() {
    sessionStorage.removeItem(SESSION_KEY);
    setAuthed(false);
  }

  const { data: contacts, isLoading } = useListContacts({
    query: { queryKey: getListContactsQueryKey(), enabled: authed },
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm" dir="rtl">
      <div className="bg-card border border-border rounded-2xl w-full max-w-2xl max-h-[90vh] flex flex-col shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-primary" />
            <span className="font-bold">لوحة الإدارة</span>
          </div>
          <div className="flex items-center gap-3">
            {authed && (
              <button onClick={logout} className="text-muted-foreground hover:text-foreground text-xs flex items-center gap-1 transition-colors">
                <LogOut className="w-3.5 h-3.5" />
                خروج
              </button>
            )}
            <button onClick={onClose} className="text-muted-foreground hover:text-foreground transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {!authed ? (
            <form onSubmit={login} className="max-w-xs mx-auto py-8 space-y-4">
              <div className="text-center mb-6">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 border border-primary/20 mb-4">
                  <Lock className="w-6 h-6 text-primary" />
                </div>
                <p className="text-sm text-muted-foreground">أدخل الباسورد للوصول إلى الطلبات</p>
              </div>
              <Input
                type="password"
                placeholder="الباسورد"
                value={pw}
                onChange={(e) => { setPw(e.target.value); setErr(false); }}
                className={`h-11 text-center font-mono bg-background ${err ? "border-red-500" : ""}`}
                autoFocus
              />
              {err && <p className="text-red-500 text-xs text-center">باسورد غير صحيح</p>}
              <Button type="submit" className="w-full h-11 font-bold">دخول</Button>
            </form>
          ) : isLoading ? (
            <div className="space-y-3 py-4">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="h-20 rounded-xl bg-background animate-pulse" />
              ))}
            </div>
          ) : !contacts?.length ? (
            <div className="text-center py-16 text-muted-foreground">
              <FileText className="w-10 h-10 mx-auto mb-3 opacity-20" />
              <p className="font-bold mb-1">لا توجد طلبات بعد</p>
              <p className="text-sm">ستظهر الطلبات هنا فور استلامها</p>
            </div>
          ) : (
            <div className="space-y-3">
              <p className="text-xs text-muted-foreground font-mono mb-4">{contacts.length} طلب مستلم</p>
              {contacts.map((c) => (
                <div key={c.id} className="bg-background border border-border rounded-xl p-4 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <User className="w-3.5 h-3.5 text-primary shrink-0" />
                      <span className="font-bold text-sm">{c.firstName} {c.lastName}</span>
                    </div>
                    <div className="flex items-center gap-1 text-muted-foreground text-[10px] font-mono">
                      <Calendar className="w-3 h-3" />
                      {new Date(c.createdAt).toLocaleDateString("ar-SA")}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-primary shrink-0" />
                    <a
                      href={`https://wa.me/${c.whatsapp.replace(/\D/g, "")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-xs text-primary hover:underline"
                      dir="ltr"
                    >
                      {c.whatsapp}
                    </a>
                  </div>
                  <div className="flex items-start gap-2">
                    <FileText className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                    <p className="text-xs text-muted-foreground leading-relaxed">{c.projectDetails}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Navbar ───────────────────────────────────────────────────────────────────

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-6 py-4 bg-background/80 backdrop-blur-md border-b border-border/50" dir="rtl">
      <div className="font-bold text-lg">مصمم.كوم</div>
      <div className="flex items-center gap-5 text-sm">
        <a href="#services" className="text-muted-foreground hover:text-foreground transition-colors">الخدمات</a>
        <a href="#portfolio" className="text-muted-foreground hover:text-foreground transition-colors">أعمالي</a>
        <a href="#contact" className="hover:opacity-80 transition-opacity">
          <Button size="sm" className="rounded-full h-8 px-4 text-xs font-bold">تواصل معي</Button>
        </a>
      </div>
    </nav>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

function Hero() {
  return (
    <section className="min-h-[100dvh] flex flex-col justify-center px-6 pt-20" dir="rtl">
      <div className="max-w-4xl mx-auto w-full">
        <p className="text-primary font-mono text-sm mb-4 tracking-widest">مصمم مواقع احترافي</p>
        <h1 className="text-[clamp(3rem,8vw,8rem)] leading-[0.95] font-bold mb-6">
          تجارب رقمية<br />
          <span className="text-muted-foreground/40">تصنع الفرق</span><br />
          وتُحقق النتائج.
        </h1>
        <p className="text-muted-foreground max-w-md text-sm leading-relaxed mb-10">
          أصمّم مواقع احترافية وعصرية لأصحاب الأعمال الطموحين. أجمع بين الإبداع البصري والأداء التقني.
        </p>
        <div className="flex items-center gap-4 flex-wrap">
          <Button size="lg" className="rounded-full h-12 px-8 font-bold" asChild>
            <a href="#contact">ابدأ مشروعك</a>
          </Button>
          <a href="#portfolio" className="text-sm text-muted-foreground hover:text-foreground transition-colors underline-offset-4 hover:underline">
            شاهد أعمالي
          </a>
        </div>
      </div>
    </section>
  );
}

// ─── Services ─────────────────────────────────────────────────────────────────

function Services() {
  const services = [
    { num: "٠١", title: "تصميم المواقع", desc: "مواقع مذهلة تعكس هوية علامتك التجارية وتجذب العملاء." },
    { num: "٠٢", title: "واجهات المستخدم", desc: "تجارب مستخدم سلسة ومصممة لزيادة التحويلات." },
    { num: "٠٣", title: "المتاجر الإلكترونية", desc: "متاجر متكاملة وسريعة تحقق المبيعات." },
    { num: "٠٤", title: "صفحات الهبوط", desc: "صفحات مقنعة تحول الزوار إلى عملاء حقيقيين." },
  ];

  return (
    <section id="services" className="py-24 px-6 border-t border-border" dir="rtl">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold mb-12">خدماتي</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((s) => (
            <div key={s.num} className="group p-6 rounded-xl border border-border hover:border-primary/50 transition-colors bg-card">
              <div className="font-mono text-primary text-xs mb-3">{s.num}</div>
              <h3 className="font-bold text-lg mb-2">{s.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Portfolio ────────────────────────────────────────────────────────────────

function Portfolio() {
  const projects = [
    { title: "متجر النور", category: "تجارة إلكترونية", image: "/portfolio-1.png" },
    { title: "لوحة السحابة", category: "منصة SaaS", image: "/portfolio-2.png" },
    { title: "مجلة الأناقة", category: "موقع تحريري", image: "/portfolio-3.png" },
    { title: "تطبيق الثروة", category: "تطبيق مالي", image: "/portfolio-4.png" },
  ];

  return (
    <section id="portfolio" className="py-24 px-6 border-t border-border bg-card" dir="rtl">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold mb-12">أعمال مختارة</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((p) => (
            <div key={p.title} className="group relative overflow-hidden rounded-xl">
              <div className="aspect-[4/3] bg-muted overflow-hidden">
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 bg-background/85 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-center">
                <p className="text-primary text-xs font-mono mb-1">{p.category}</p>
                <h3 className="font-bold text-xl">{p.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Contact ──────────────────────────────────────────────────────────────────

const formSchema = z.object({
  firstName: z.string().min(2, "الاسم الأول مطلوب"),
  lastName: z.string().min(2, "اسم العائلة مطلوب"),
  whatsapp: z.string().min(7, "رقم واتساب صحيح مطلوب"),
  projectDetails: z.string().min(10, "يرجى كتابة تفاصيل مشروعك"),
});

function Contact() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const createContact = useCreateContact();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { firstName: "", lastName: "", whatsapp: "", projectDetails: "" },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    createContact.mutate(
      { data: values },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListContactsQueryKey() });
          queryClient.invalidateQueries({ queryKey: getGetContactStatsQueryKey() });
          toast({
            title: "تم استلام طلبك",
            description: (
              <div className="flex items-start gap-3 mt-2" dir="rtl">
                <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5 shrink-0" />
                <div className="text-sm">
                  <p>شكراً {values.firstName}! سأتواصل معك على الواتساب قريباً.</p>
                </div>
              </div>
            ),
            className: "bg-[#111] border-[#222] text-white",
          });
          form.reset();
        },
        onError: () => {
          toast({ variant: "destructive", title: "حدث خطأ", description: "يرجى المحاولة مرة أخرى." });
        },
      }
    );
  }

  return (
    <section id="contact" className="py-24 px-6 border-t border-border" dir="rtl">
      <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div>
          <h2 className="text-3xl font-bold mb-4">لنتحدث.</h2>
          <p className="text-muted-foreground text-sm leading-relaxed mb-8">
            أخبرني عن مشروعك وسأتواصل معك على الواتساب لمناقشة التفاصيل.
          </p>
          <div className="space-y-4 text-sm">
            <div>
              <p className="text-muted-foreground text-xs mb-1">واتساب</p>
              <p className="font-mono text-primary">+966 5X XXX XXXX</p>
            </div>
            <div>
              <p className="text-muted-foreground text-xs mb-1">الموقع</p>
              <p>متاح للعمل عن بُعد</p>
            </div>
          </div>
        </div>

        <div className="bg-card p-6 rounded-2xl border border-border">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <FormField control={form.control} name="firstName" render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs text-muted-foreground">الاسم الأول</FormLabel>
                    <FormControl>
                      <Input placeholder="محمد" className="bg-background h-11" {...field} />
                    </FormControl>
                    <FormMessage className="text-xs" />
                  </FormItem>
                )} />
                <FormField control={form.control} name="lastName" render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs text-muted-foreground">اسم العائلة</FormLabel>
                    <FormControl>
                      <Input placeholder="العمري" className="bg-background h-11" {...field} />
                    </FormControl>
                    <FormMessage className="text-xs" />
                  </FormItem>
                )} />
              </div>
              <FormField control={form.control} name="whatsapp" render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xs text-muted-foreground">رقم الواتساب</FormLabel>
                  <FormControl>
                    <Input placeholder="+966 5X XXX XXXX" className="bg-background h-11 font-mono" dir="ltr" {...field} />
                  </FormControl>
                  <FormMessage className="text-xs" />
                </FormItem>
              )} />
              <FormField control={form.control} name="projectDetails" render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xs text-muted-foreground">تفاصيل المشروع</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="أخبرني عن مشروعك: ما هو نشاطك التجاري؟ ماذا تحتاج؟ ما هي ميزانيتك التقريبية؟"
                      className="bg-background min-h-[100px] resize-none"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage className="text-xs" />
                </FormItem>
              )} />
              <Button type="submit" disabled={createContact.isPending} className="w-full h-11 font-bold">
                {createContact.isPending ? "جاري الإرسال..." : "أرسل طلبك"}
                <ArrowLeft className="mr-2 w-4 h-4" />
              </Button>
            </form>
          </Form>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────

function Footer({ onAdminOpen }: { onAdminOpen: () => void }) {
  return (
    <footer className="py-8 px-6 border-t border-border" dir="rtl">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="font-bold">مصمم.كوم</div>
        <div className="flex items-center gap-5 text-muted-foreground">
          <a href="#" className="hover:text-primary transition-colors"><Github className="w-4 h-4" /></a>
          <a href="#" className="hover:text-primary transition-colors"><Instagram className="w-4 h-4" /></a>
          <a href="#" className="hover:text-primary transition-colors"><Linkedin className="w-4 h-4" /></a>
        </div>
        <div className="flex items-center gap-4">
          <span className="font-mono text-xs text-muted-foreground">&copy; {new Date().getFullYear()}</span>
          <button
            onClick={onAdminOpen}
            className="text-muted-foreground/40 hover:text-muted-foreground transition-colors text-[10px] font-mono"
          >
            إدارة
          </button>
        </div>
      </div>
    </footer>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function Home() {
  const [adminOpen, setAdminOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {adminOpen && <AdminModal onClose={() => setAdminOpen(false)} />}
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Portfolio />
        <Contact />
      </main>
      <Footer onAdminOpen={() => setAdminOpen(true)} />
    </div>
  );
}
