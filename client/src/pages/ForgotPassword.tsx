import { useState } from "react";
import { useLocation } from "wouter";
import { useLanguage } from "@/store/languageStore";

const LANG_OPTIONS = [
  { code: "en" as const, label: "EN", flag: "🇺🇸" },
  { code: "es" as const, label: "ES", flag: "🇪🇸" },
];

export function ForgotPassword() {
  const [, navigate] = useLocation();
  const { language, setLanguage } = useLanguage();
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const isEn = language === "en";

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950 flex flex-col">
      <header className="flex items-center justify-between px-5 py-4">
        <div className="flex items-center">
          <img src="/figmaAssets/logo-fanbudi-light.png" alt="FanBudi" className="dark:hidden h-6 object-contain" />
          <img src="/figmaAssets/logo-fanbudi-dark.png" alt="FanBudi" className="hidden dark:block h-6 object-contain" />
        </div>
        <div className="flex items-center gap-1 bg-neutral-100 dark:bg-neutral-800 rounded-full p-0.5">
          {LANG_OPTIONS.map((l) => (
            <button
              key={l.code}
              data-testid={`lang-toggle-${l.code}`}
              onClick={() => setLanguage(l.code)}
              className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold transition-all ${
                language === l.code
                  ? "bg-white dark:bg-neutral-700 text-neutral-900 dark:text-white shadow-sm"
                  : "text-neutral-500 dark:text-neutral-400"
              }`}
            >
              <span>{l.flag}</span>
              {l.label}
            </button>
          ))}
        </div>
      </header>

      <div className="flex-1 flex flex-col items-center justify-center px-5 pb-10">
        <div className="w-full max-w-sm bg-white dark:bg-neutral-900 rounded-2xl shadow-xl shadow-black/5 dark:shadow-black/30 border border-neutral-100 dark:border-neutral-800 p-6">
          {!sent ? (
            <>
              <button
                data-testid="btn-back-to-login"
                onClick={() => navigate("/login")}
                className="flex items-center gap-1.5 text-xs font-semibold text-neutral-500 dark:text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 mb-5 transition-colors"
              >
                <i className="fa-solid fa-arrow-left text-[10px]" />
                {isEn ? "Back to login" : "Volver al inicio"}
              </button>

              <div className="text-center mb-6">
                <div className="w-14 h-14 rounded-2xl bg-amber-50 dark:bg-amber-950/30 flex items-center justify-center mx-auto mb-4">
                  <i className="fa-solid fa-lock text-amber-600 dark:text-amber-400 text-xl" />
                </div>
                <h1 className="text-xl font-bold text-neutral-900 dark:text-white mb-1">
                  {isEn ? "Reset your password" : "Restablece tu contraseña"}
                </h1>
                <p className="text-sm text-neutral-500 dark:text-neutral-400">
                  {isEn
                    ? "Enter the email associated with your account and we'll send a reset link."
                    : "Ingresa el correo asociado a tu cuenta y te enviaremos un enlace."}
                </p>
              </div>

              <div className="mb-5">
                <label className="block text-xs font-semibold text-neutral-600 dark:text-neutral-400 mb-1.5">
                  {isEn ? "Email" : "Correo electrónico"}
                </label>
                <input
                  data-testid="input-reset-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={isEn ? "you@example.com" : "tu@ejemplo.com"}
                  className="w-full h-11 px-4 rounded-xl border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-sm text-neutral-900 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-neutral-500 outline-none focus:border-red-500 transition-colors"
                />
              </div>

              <button
                data-testid="btn-send-reset"
                onClick={() => setSent(true)}
                className="w-full h-12 rounded-xl bg-red-600 hover:bg-red-700 transition-colors text-sm font-bold text-white shadow-lg shadow-red-600/20"
              >
                {isEn ? "Send Reset Link" : "Enviar enlace"}
              </button>
            </>
          ) : (
            <div className="text-center py-4">
              <div className="w-16 h-16 rounded-full bg-green-50 dark:bg-green-950/30 flex items-center justify-center mx-auto mb-4">
                <i className="fa-solid fa-circle-check text-green-600 dark:text-green-400 text-3xl" />
              </div>
              <h2 className="text-xl font-bold text-neutral-900 dark:text-white mb-2">
                {isEn ? "Check your email" : "Revisa tu correo"}
              </h2>
              <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-6">
                {isEn
                  ? `We've sent a password reset link to ${email || "your email"}. Check your inbox and follow the instructions.`
                  : `Hemos enviado un enlace de restablecimiento a ${email || "tu correo"}. Revisa tu bandeja de entrada y sigue las instrucciones.`}
              </p>
              <button
                data-testid="btn-back-to-login-confirm"
                onClick={() => navigate("/login")}
                className="w-full h-12 rounded-xl bg-red-600 hover:bg-red-700 transition-colors text-sm font-bold text-white shadow-lg shadow-red-600/20"
              >
                {isEn ? "Back to Login" : "Volver al inicio de sesión"}
              </button>
              <button
                data-testid="btn-resend"
                onClick={() => {}}
                className="w-full text-center mt-3 text-xs text-neutral-500 dark:text-neutral-400 font-semibold hover:text-red-600 dark:hover:text-red-400 transition-colors"
              >
                {isEn ? "Didn't receive it? Resend" : "¿No lo recibiste? Reenviar"}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
