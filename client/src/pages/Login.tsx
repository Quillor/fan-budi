import { useState } from "react";
import { useLocation } from "wouter";
import { useLanguage } from "@/store/languageStore";

const LANG_OPTIONS = [
  { code: "en" as const, label: "EN", flag: "🇺🇸" },
  { code: "es" as const, label: "ES", flag: "🇪🇸" },
];

export function Login() {
  const [, navigate] = useLocation();
  const { language, setLanguage } = useLanguage();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const isEn = language === "en";

  function validate() {
    const e: Record<string, string> = {};
    if (!email.trim()) e.email = isEn ? "Email is required" : "Se requiere correo electrónico";
    else if (!/\S+@\S+\.\S+/.test(email)) e.email = isEn ? "Invalid email address" : "Dirección de correo no válida";
    if (!password) e.password = isEn ? "Password is required" : "Se requiere contraseña";
    else if (password.length < 8) e.password = isEn ? "Password must be at least 8 characters" : "La contraseña debe tener al menos 8 caracteres";
    if (mode === "signup" && password !== confirm) e.confirm = isEn ? "Passwords do not match" : "Las contraseñas no coinciden";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleEmailSubmit() {
    if (!validate()) return;
    navigate("/onboarding?step=2&method=email");
  }

  function handleSSO(provider: string) {
    navigate(`/onboarding?step=2&method=${provider}`);
  }

  return (
    <div className="min-h-screen bg-white dark:bg-neutral-950 flex flex-col">
      <header className="flex items-center justify-between px-5 py-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-red-600 flex items-center justify-center">
            <i className="fa-solid fa-fire text-white text-sm" />
          </div>
          <span className="text-lg font-bold text-neutral-900 dark:text-white tracking-tight">FanBudi</span>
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
        <div className="w-full max-w-sm">
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-red-500/20">
              <i className="fa-solid fa-fire text-white text-2xl" />
            </div>
            <h1 className="text-2xl font-bold text-neutral-900 dark:text-white mb-1">
              {mode === "signin"
                ? isEn ? "Welcome back" : "Bienvenido de nuevo"
                : isEn ? "Create your account" : "Crea tu cuenta"}
            </h1>
            <p className="text-sm text-neutral-500 dark:text-neutral-400">
              {isEn ? "Your sports community awaits" : "Tu comunidad deportiva te espera"}
            </p>
          </div>

          <div className="space-y-3 mb-6">
            <button
              data-testid="btn-google-sso"
              onClick={() => handleSSO("google")}
              className="w-full flex items-center justify-center gap-3 h-12 rounded-xl border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors text-sm font-semibold text-neutral-700 dark:text-neutral-200"
            >
              <svg width="18" height="18" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              {isEn ? "Continue with Google" : "Continuar con Google"}
            </button>

            <button
              data-testid="btn-apple-sso"
              onClick={() => handleSSO("apple")}
              className="w-full flex items-center justify-center gap-3 h-12 rounded-xl bg-neutral-900 dark:bg-white hover:bg-neutral-800 dark:hover:bg-neutral-100 transition-colors text-sm font-semibold text-white dark:text-neutral-900"
            >
              <i className="fa-brands fa-apple text-lg" />
              {isEn ? "Continue with Apple" : "Continuar con Apple"}
            </button>
          </div>

          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 h-px bg-neutral-200 dark:bg-neutral-700" />
            <span className="text-xs text-neutral-400 dark:text-neutral-500 font-medium uppercase tracking-wider">
              {isEn ? "or" : "o"}
            </span>
            <div className="flex-1 h-px bg-neutral-200 dark:bg-neutral-700" />
          </div>

          <div className="space-y-3 mb-5">
            <div>
              <label className="block text-xs font-semibold text-neutral-600 dark:text-neutral-400 mb-1.5">
                {isEn ? "Email" : "Correo electrónico"}
              </label>
              <input
                data-testid="input-email"
                type="email"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setErrors((p) => ({ ...p, email: "" })); }}
                placeholder={isEn ? "you@example.com" : "tu@ejemplo.com"}
                className={`w-full h-11 px-4 rounded-xl border bg-white dark:bg-neutral-900 text-sm text-neutral-900 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-neutral-500 outline-none transition-colors ${
                  errors.email ? "border-red-500" : "border-neutral-200 dark:border-neutral-700 focus:border-red-500"
                }`}
              />
              {errors.email && <p className="text-[11px] text-red-500 mt-1">{errors.email}</p>}
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-600 dark:text-neutral-400 mb-1.5">
                {isEn ? "Password" : "Contraseña"}
              </label>
              <div className="relative">
                <input
                  data-testid="input-password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => { setPassword(e.target.value); setErrors((p) => ({ ...p, password: "" })); }}
                  placeholder="••••••••"
                  className={`w-full h-11 px-4 pr-10 rounded-xl border bg-white dark:bg-neutral-900 text-sm text-neutral-900 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-neutral-500 outline-none transition-colors ${
                    errors.password ? "border-red-500" : "border-neutral-200 dark:border-neutral-700 focus:border-red-500"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-300"
                >
                  <i className={`fa-solid ${showPassword ? "fa-eye-slash" : "fa-eye"} text-sm`} />
                </button>
              </div>
              {errors.password && <p className="text-[11px] text-red-500 mt-1">{errors.password}</p>}
            </div>

            {mode === "signup" && (
              <div>
                <label className="block text-xs font-semibold text-neutral-600 dark:text-neutral-400 mb-1.5">
                  {isEn ? "Confirm Password" : "Confirmar contraseña"}
                </label>
                <div className="relative">
                  <input
                    data-testid="input-confirm-password"
                    type={showConfirm ? "text" : "password"}
                    value={confirm}
                    onChange={(e) => { setConfirm(e.target.value); setErrors((p) => ({ ...p, confirm: "" })); }}
                    placeholder="••••••••"
                    className={`w-full h-11 px-4 pr-10 rounded-xl border bg-white dark:bg-neutral-900 text-sm text-neutral-900 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-neutral-500 outline-none transition-colors ${
                      errors.confirm ? "border-red-500" : "border-neutral-200 dark:border-neutral-700 focus:border-red-500"
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm(!showConfirm)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-300"
                  >
                    <i className={`fa-solid ${showConfirm ? "fa-eye-slash" : "fa-eye"} text-sm`} />
                  </button>
                </div>
                {errors.confirm && <p className="text-[11px] text-red-500 mt-1">{errors.confirm}</p>}
              </div>
            )}
          </div>

          <button
            data-testid="btn-email-submit"
            onClick={handleEmailSubmit}
            className="w-full h-12 rounded-xl bg-red-600 hover:bg-red-700 transition-colors text-sm font-bold text-white shadow-lg shadow-red-600/20"
          >
            {mode === "signin"
              ? isEn ? "Sign In" : "Iniciar sesión"
              : isEn ? "Create Account" : "Crear cuenta"}
          </button>

          {mode === "signin" && (
            <button className="w-full text-center mt-3 text-xs text-red-600 dark:text-red-400 font-semibold hover:underline">
              {isEn ? "Forgot password?" : "¿Olvidaste tu contraseña?"}
            </button>
          )}

          <div className="mt-8 text-center">
            <p className="text-sm text-neutral-500 dark:text-neutral-400">
              {mode === "signin"
                ? isEn ? "Don't have an account?" : "¿No tienes una cuenta?"
                : isEn ? "Already have an account?" : "¿Ya tienes una cuenta?"}
              {" "}
              <button
                data-testid="btn-toggle-mode"
                onClick={() => { setMode(mode === "signin" ? "signup" : "signin"); setErrors({}); }}
                className="text-red-600 dark:text-red-400 font-semibold hover:underline"
              >
                {mode === "signin"
                  ? isEn ? "Sign Up" : "Regístrate"
                  : isEn ? "Sign In" : "Inicia sesión"}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
