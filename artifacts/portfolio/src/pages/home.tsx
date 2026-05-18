import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { ArrowLeft, ArrowUpLeft, Github, Instagram, Linkedin, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useCreateContact, useGetContactStats, useListContacts, getGetContactStatsQueryKey, getListContactsQueryKey } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";
import { useQueryClient } from "@tanstack/react-query";

function Navbar() {
  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 mix-blend-difference"
      dir="rtl"
    >
      <div className="font-bold text-xl tracking-tight">مصمم.كوم</div>
      <div className="flex items-center gap-6 text-sm uppercase font-mono">
        <a href="#services" className="hover:text-primary transition-colors">الخدمات</a>
        <a href="#portfolio" className="hover:text-primary transition-colors">أعمالي</a>
        <a href="#contact" className="hover:text-primary transition-colors">تواصل</a>
      </div>
    </motion.nav>
  );
}

function Hero() {
  return (
    <section className="relative min-h-[100dvh] flex flex-col justify-center px-6 pt-20 overflow-hidden" dir="rtl">
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute top-1/4 -left-1/4 w-[800px] h-[800px] bg-primary rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto w-full z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h1 className="text-[clamp(3.5rem,9vw,11rem)] leading-[0.9] tracking-tight font-bold uppercase mb-6">
            تجارب رقمية<br />
            <span className="text-outline">تصنع الفرق</span><br />
            وتُحقق النتائج.
          </h1>
        </motion.div>

        <motion.div
          className="flex flex-col md:flex-row md:items-end justify-between gap-8 mt-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <p className="max-w-md text-muted-foreground text-sm leading-relaxed">
            أصمّم مواقع احترافية وعصرية لأصحاب الأعمال الطموحين. أجمع بين الإبداع البصري والأداء التقني لأبني تجارب رقمية لا تُنسى.
          </p>
          <Button size="lg" className="rounded-full h-14 px-8 text-lg group font-bold" asChild>
            <a href="#contact">
              ابدأ مشروعك
              <ArrowUpLeft className="mr-2 group-hover:rotate-45 transition-transform" />
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}

function Services() {
  const services = [
    { num: "٠١", title: "تصميم المواقع", desc: "مواقع مذهلة تعكس هوية علامتك التجارية وتجذب العملاء." },
    { num: "٠٢", title: "واجهات المستخدم", desc: "تجارب مستخدم سلسة وجذابة مصممة لزيادة التحويلات." },
    { num: "٠٣", title: "المتاجر الإلكترونية", desc: "متاجر إلكترونية متكاملة وسريعة تحقق المبيعات." },
    { num: "٠٤", title: "صفحات الهبوط", desc: "صفحات هبوط مقنعة تحول الزوار إلى عملاء حقيقيين." },
  ];

  return (
    <section id="services" className="py-32 px-6" dir="rtl">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <h2 className="text-5xl md:text-7xl font-bold">خدماتي</h2>
          <div className="h-[1px] w-full bg-border mt-8" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
          {services.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group cursor-default"
            >
              <div className="font-mono text-primary mb-4">{s.num}</div>
              <h3 className="text-3xl font-bold mb-4 group-hover:text-primary transition-colors">{s.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
              <div className="h-[1px] w-full bg-border mt-8 scale-x-0 group-hover:scale-x-100 origin-right transition-transform duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Portfolio() {
  const projects = [
    { title: "متجر النور", category: "تجارة إلكترونية", image: "/portfolio-1.png" },
    { title: "لوحة السحابة", category: "منصة SaaS", image: "/portfolio-2.png" },
    { title: "مجلة الأناقة", category: "موقع تحريري", image: "/portfolio-3.png" },
    { title: "تطبيق الثروة", category: "تطبيق مالي", image: "/portfolio-4.png" },
  ];

  return (
    <section id="portfolio" className="py-32 px-6 bg-card" dir="rtl">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-20">
          <h2 className="text-5xl md:text-7xl font-bold">أعمال<br />مختارة</h2>
          <p className="font-mono text-sm text-muted-foreground hidden md:block">٢٠٢٣ — ٢٠٢٤</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className={`group relative overflow-hidden rounded-xl ${i % 2 !== 0 ? 'md:mt-24' : ''}`}
            >
              <div className="aspect-[4/3] overflow-hidden bg-muted">
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 bg-background/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-6 text-center">
                <p className="font-mono text-primary text-sm mb-2">{p.category}</p>
                <h3 className="text-3xl font-bold uppercase">{p.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stats() {
  const { data: stats } = useGetContactStats({ query: { queryKey: getGetContactStatsQueryKey() } });
  const { data: contacts } = useListContacts({ query: { queryKey: getListContactsQueryKey() } });

  return (
    <section className="py-32 px-6 border-y border-border overflow-hidden" dir="rtl">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-1">
            <h2 className="text-3xl font-bold mb-6">بالأرقام</h2>
            <p className="text-sm text-muted-foreground mb-8 leading-relaxed">
              الشفافية تبني الثقة. هذه إحصائيات حقيقية لطلبات المشاريع الواردة.
            </p>
            <div className="space-y-6 text-sm">
              <div className="flex justify-between border-b border-border pb-4">
                <span className="text-muted-foreground">إجمالي الطلبات</span>
                <span className="text-primary font-bold font-mono">{stats?.total ?? 0}</span>
              </div>
              <div className="flex justify-between border-b border-border pb-4">
                <span className="text-muted-foreground">هذا الشهر</span>
                <span className="text-primary font-bold font-mono">{stats?.thisMonth ?? 0}</span>
              </div>
              <div className="flex justify-between border-b border-border pb-4">
                <span className="text-muted-foreground">هذا الأسبوع</span>
                <span className="text-primary font-bold font-mono">{stats?.thisWeek ?? 0}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 relative">
            <h3 className="font-mono text-sm text-primary mb-6 uppercase tracking-widest">آخر الطلبات الواردة</h3>
            <div className="h-[300px] overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background z-10 pointer-events-none" />
              <motion.div
                animate={{ y: ["0%", "-50%"] }}
                transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
                className="space-y-4"
              >
                {contacts?.concat(contacts ?? []).map((contact, i) => (
                  <div key={`${contact.id}-${i}`} className="p-4 bg-card border border-border rounded-lg flex items-start gap-4">
                    <div className="w-2 h-2 mt-2 bg-primary rounded-full shadow-[0_0_10px_rgba(184,255,43,0.5)] shrink-0" />
                    <div>
                      <p className="font-bold">{contact.firstName} {contact.lastName}</p>
                      <p className="text-xs text-muted-foreground mt-1 line-clamp-1">{contact.projectDetails}</p>
                      <p className="font-mono text-[10px] text-muted-foreground/50 mt-2">
                        {new Date(contact.createdAt).toLocaleDateString("ar-SA")}
                      </p>
                    </div>
                  </div>
                ))}
                {!contacts?.length && (
                  <div className="text-muted-foreground text-sm py-8 text-center">لا توجد طلبات حتى الآن.</div>
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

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
    defaultValues: {
      firstName: "",
      lastName: "",
      whatsapp: "",
      projectDetails: "",
    },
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
                  <p>شكراً {values.firstName}!</p>
                  <p className="text-muted-foreground mt-1">سأراجع تفاصيل مشروعك وأتواصل معك على الواتساب قريباً.</p>
                </div>
              </div>
            ),
            className: "bg-[#111] border-[#222] text-white",
          });
          form.reset();
        },
        onError: () => {
          toast({
            variant: "destructive",
            title: "حدث خطأ",
            description: "يرجى المحاولة مرة أخرى.",
          });
        },
      }
    );
  }

  return (
    <section id="contact" className="py-32 px-6" dir="rtl">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div>
          <h2 className="text-5xl md:text-7xl font-bold mb-8">لنتحدث.</h2>
          <p className="text-muted-foreground leading-relaxed max-w-md mb-12">
            أقبل مشاريع جديدة الآن. أخبرني عن فكرتك وميزانيتك والجدول الزمني المناسب لك.
          </p>

          <div className="space-y-6 text-sm">
            <div>
              <p className="text-muted-foreground mb-1">واتساب</p>
              <p className="text-primary">+966 5X XXX XXXX</p>
            </div>
            <div>
              <p className="text-muted-foreground mb-1">الموقع</p>
              <p>متاح للعمل عن بُعد — في أي مكان</p>
            </div>
          </div>
        </div>

        <div className="bg-card p-8 rounded-2xl border border-border relative overflow-hidden">
          <div className="absolute top-0 left-0 w-64 h-64 bg-primary/5 rounded-full blur-[80px] pointer-events-none" />

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 relative z-10">
              <div className="grid grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="firstName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-mono uppercase text-xs">الاسم الأول</FormLabel>
                      <FormControl>
                        <Input placeholder="محمد" className="bg-background border-border h-12" {...field} />
                      </FormControl>
                      <FormMessage className="text-xs" />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="lastName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-mono uppercase text-xs">اسم العائلة</FormLabel>
                      <FormControl>
                        <Input placeholder="العمري" className="bg-background border-border h-12" {...field} />
                      </FormControl>
                      <FormMessage className="text-xs" />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="whatsapp"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="font-mono uppercase text-xs">رقم الواتساب</FormLabel>
                    <FormControl>
                      <Input placeholder="+966 5X XXX XXXX" className="bg-background border-border h-12 font-mono" dir="ltr" {...field} />
                    </FormControl>
                    <FormMessage className="text-xs" />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="projectDetails"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="font-mono uppercase text-xs">تفاصيل المشروع</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="أخبرني عن مشروعك: ما هو نشاطك التجاري؟ ماذا تحتاج؟ ما هي ميزانيتك التقريبية؟"
                        className="bg-background border-border min-h-[120px] resize-none"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage className="text-xs" />
                  </FormItem>
                )}
              />

              <Button
                type="submit"
                size="lg"
                disabled={createContact.isPending}
                className="w-full h-14 rounded-xl font-bold text-lg group"
              >
                {createContact.isPending ? "جاري الإرسال..." : "أرسل طلبك"}
                <ArrowLeft className="mr-2 w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              </Button>
            </form>
          </Form>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-border mt-20" dir="rtl">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="font-bold text-2xl">مصمم.كوم</div>

        <div className="flex items-center gap-6 text-muted-foreground">
          <a href="#" className="hover:text-primary transition-colors"><Github className="w-5 h-5" /></a>
          <a href="#" className="hover:text-primary transition-colors"><Instagram className="w-5 h-5" /></a>
          <a href="#" className="hover:text-primary transition-colors"><Linkedin className="w-5 h-5" /></a>
        </div>

        <div className="font-mono text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} جميع الحقوق محفوظة.
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Portfolio />
        <Stats />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
