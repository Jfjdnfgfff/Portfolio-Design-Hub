import { useState } from "react";
import { motion } from "framer-motion";
import { Lock, LogOut, Phone, User, FileText, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useListContacts, getListContactsQueryKey } from "@workspace/api-client-react";

const ADMIN_PASSWORD = "admin2024";
const SESSION_KEY = "portfolio_admin_auth";

function LoginScreen({ onLogin }: { onLogin: () => void }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      sessionStorage.setItem(SESSION_KEY, "1");
      onLogin();
    } else {
      setError(true);
      setPassword("");
    }
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4" dir="rtl">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-sm"
      >
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <Lock className="w-7 h-7 text-primary" />
          </div>
          <h1 className="text-3xl font-bold mb-2">لوحة الإدارة</h1>
          <p className="text-muted-foreground text-sm">أدخل الباسورد للوصول إلى الطلبات</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Input
              type="password"
              placeholder="الباسورد"
              value={password}
              onChange={(e) => { setPassword(e.target.value); setError(false); }}
              className={`h-12 text-center font-mono bg-card border-border ${error ? "border-red-500 focus-visible:ring-red-500" : ""}`}
              autoFocus
            />
            {error && (
              <p className="text-red-500 text-xs mt-2 text-center">باسورد غير صحيح. حاول مرة أخرى.</p>
            )}
          </div>
          <Button type="submit" className="w-full h-12 font-bold text-base">
            دخول
          </Button>
        </form>

        <p className="text-center mt-8">
          <a href="/" className="text-muted-foreground text-xs hover:text-primary transition-colors">
            العودة للموقع
          </a>
        </p>
      </motion.div>
    </div>
  );
}

function AdminDashboard({ onLogout }: { onLogout: () => void }) {
  const { data: contacts, isLoading } = useListContacts({
    query: { queryKey: getListContactsQueryKey() },
  });

  return (
    <div className="min-h-screen bg-background" dir="rtl">
      <header className="border-b border-border px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 bg-primary rounded-full shadow-[0_0_8px_rgba(184,255,43,0.6)]" />
          <h1 className="font-bold text-lg">لوحة الإدارة</h1>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-muted-foreground text-sm font-mono">
            {contacts?.length ?? 0} طلب
          </span>
          <Button variant="ghost" size="sm" onClick={onLogout} className="text-muted-foreground hover:text-foreground">
            <LogOut className="w-4 h-4 ml-2" />
            خروج
          </Button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-10">
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-1">طلبات المشاريع</h2>
          <p className="text-muted-foreground text-sm">جميع الطلبات الواردة من زوار الموقع</p>
        </div>

        {isLoading ? (
          <div className="space-y-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-24 rounded-xl bg-card animate-pulse border border-border" />
            ))}
          </div>
        ) : !contacts?.length ? (
          <div className="text-center py-24 text-muted-foreground">
            <FileText className="w-12 h-12 mx-auto mb-4 opacity-20" />
            <p className="text-lg font-bold mb-1">لا توجد طلبات بعد</p>
            <p className="text-sm">ستظهر الطلبات هنا فور استلامها</p>
          </div>
        ) : (
          <div className="space-y-4">
            {contacts.map((contact, i) => (
              <motion.div
                key={contact.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: i * 0.05 }}
                className="bg-card border border-border rounded-xl p-6 hover:border-primary/30 transition-colors"
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  <div className="flex-1 space-y-3">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-primary shrink-0" />
                      <span className="font-bold text-lg">
                        {contact.firstName} {contact.lastName}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-primary shrink-0" />
                      <a
                        href={`https://wa.me/${contact.whatsapp.replace(/\D/g, "")}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-sm text-primary hover:underline"
                        dir="ltr"
                      >
                        {contact.whatsapp}
                      </a>
                    </div>
                    <div className="flex items-start gap-2">
                      <FileText className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {contact.projectDetails}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground text-xs font-mono md:text-right shrink-0">
                    <Calendar className="w-3.5 h-3.5" />
                    {new Date(contact.createdAt).toLocaleDateString("ar-SA", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(
    () => sessionStorage.getItem(SESSION_KEY) === "1"
  );

  function handleLogin() {
    setIsAuthenticated(true);
  }

  function handleLogout() {
    sessionStorage.removeItem(SESSION_KEY);
    setIsAuthenticated(false);
  }

  if (!isAuthenticated) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  return <AdminDashboard onLogout={handleLogout} />;
}
