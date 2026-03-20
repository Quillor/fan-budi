import { useState, useRef } from "react";
import { useLocation } from "wouter";
import { DesktopNav } from "@/components/DesktopNav";
import { MobileNavigationSection } from "@/pages/sections/MobileNavigationSection";
import { useTheme, type ThemeMode } from "@/store/themeStore";
import { useLanguage } from "@/store/languageStore";
import { useUser } from "@/store/userStore";
import { nationStats } from "@/data/adminData";

/* ── Toggle switch component ── */
function Toggle({ checked, onChange }: { checked: boolean; onChange: () => void }) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      onClick={onChange}
      className={`relative inline-flex h-[22px] w-[38px] items-center rounded-full transition-colors focus:outline-none flex-shrink-0 ${
        checked ? "bg-red-600" : "bg-neutral-300 dark:bg-neutral-600"
      }`}
    >
      <span
        className={`inline-block h-[16px] w-[16px] rounded-full bg-white shadow-sm transition-transform ${
          checked ? "translate-x-[18px]" : "translate-x-[3px]"
        }`}
      />
    </button>
  );
}

/* ── Settings state ── */
interface SettingsState {
  pushNotifications: boolean;
  emailNotifications: boolean;
  gameAlerts: boolean;
  privateAccount: boolean;
  twoFactor: boolean;
}

/* ── Dark Mode detail panel ── */
function DarkModePanel() {
  const { mode, setMode } = useTheme();
  const { language, t } = useLanguage();

  const themes: { value: ThemeMode; icon: string; label: string }[] = [
    { value: "light",  icon: "fa-solid fa-sun",           label: t("theme_light") },
    { value: "dark",   icon: "fa-solid fa-moon",          label: t("theme_dark") },
    { value: "system", icon: "fa-solid fa-circle-half-stroke", label: t("theme_system") },
  ];

  return (
    <div className="flex flex-col gap-6 p-6 max-w-[560px] mx-auto w-full">
      <h2 className="text-[18px] font-bold text-neutral-950 dark:text-white">{t("dark_mode")}</h2>

      <div className="flex flex-col gap-3">
        <div className="grid grid-cols-3 gap-3">
          {themes.map(({ value, icon, label }) => {
            const active = mode === value;
            return (
              <button
                key={value}
                onClick={() => setMode(value)}
                className={`flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all ${
                  active
                    ? "border-red-600 bg-red-50 dark:bg-red-950/30"
                    : "border-neutral-200 dark:border-neutral-700 hover:border-neutral-300 dark:hover:border-neutral-600 bg-white dark:bg-neutral-900"
                }`}
              >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  active ? "bg-red-100 dark:bg-red-900/50" : "bg-neutral-100 dark:bg-neutral-800"
                }`}>
                  <i className={`${icon} text-[16px] ${active ? "text-red-600" : "text-neutral-500 dark:text-neutral-400"}`} />
                </div>
                <span className={`text-[13px] font-semibold ${active ? "text-red-600" : "text-neutral-700 dark:text-neutral-300"}`}>
                  {label}
                </span>
                {active && <i className="fa-solid fa-circle-check text-[12px] text-red-600" />}
              </button>
            );
          })}
        </div>
        <p className="text-[12px] text-neutral-400 dark:text-neutral-500">
          {mode === "system"
            ? (language === "es" ? "Sigue la configuración de tu dispositivo automáticamente." : "Automatically follows your device's system setting.")
            : mode === "dark"
            ? (language === "es" ? "Modo oscuro siempre activado." : "Dark mode is always on.")
            : (language === "es" ? "Modo claro siempre activado." : "Light mode is always on.")}
        </p>
      </div>
    </div>
  );
}

/* ── Language detail panel ── */
function LanguagePanel() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <div className="flex flex-col gap-6 p-6 max-w-[560px] mx-auto w-full">
      <h2 className="text-[18px] font-bold text-neutral-950 dark:text-white">{t("language")}</h2>

      <div className="flex flex-col gap-2">
        {(["en", "es"] as const).map((lang) => {
          const active = language === lang;
          const flagEmoji = lang === "en" ? "🇺🇸" : "🇪🇸";
          const langLabel = lang === "en" ? t("english") : t("spanish");
          return (
            <button
              key={lang}
              onClick={() => setLanguage(lang)}
              className={`flex items-center justify-between p-4 rounded-2xl border-2 transition-all text-left ${
                active
                  ? "border-red-600 bg-red-50 dark:bg-red-950/30"
                  : "border-neutral-200 dark:border-neutral-700 hover:border-neutral-300 dark:hover:border-neutral-600 bg-white dark:bg-neutral-900"
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-[22px] leading-none">{flagEmoji}</span>
                <span className={`text-[14px] font-semibold ${active ? "text-red-600" : "text-neutral-800 dark:text-neutral-200"}`}>
                  {langLabel}
                </span>
              </div>
              {active && <i className="fa-solid fa-circle-check text-[14px] text-red-600" />}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ── Push Notifications detail panel ── */
function PushNotificationsPanel() {
  const { t } = useLanguage();
  const isEs = t("language") === "Idioma";
  const [toggles, setToggles] = useState({
    newFollower: true,
    postLiked: true,
    commentReply: true,
    nationActivity: false,
    gameReminders: true,
    directMessages: true,
  });

  const scenarios = [
    { key: "newFollower" as const, label: isEs ? "Nuevo seguidor" : "New Follower", desc: isEs ? "Cuando alguien te sigue" : "When someone follows you" },
    { key: "postLiked" as const, label: isEs ? "Publicación con Me Gusta" : "Post Liked", desc: isEs ? "Cuando alguien da me gusta a tu publicación" : "When someone likes your post" },
    { key: "commentReply" as const, label: isEs ? "Respuesta a comentario" : "Comment Reply", desc: isEs ? "Cuando alguien responde tu comentario" : "When someone replies to your comment" },
    { key: "nationActivity" as const, label: isEs ? "Actividad de la nación" : "Nation Activity", desc: isEs ? "Actualizaciones de tus naciones" : "Updates from your nations" },
    { key: "gameReminders" as const, label: isEs ? "Recordatorios de juegos" : "Game Reminders", desc: isEs ? "Antes de que empiecen los juegos" : "Before your nation's games start" },
    { key: "directMessages" as const, label: isEs ? "Mensajes directos" : "Direct Messages", desc: isEs ? "Cuando recibes un mensaje nuevo" : "When you receive a new message" },
  ];

  return (
    <div className="flex flex-col gap-2 p-6 max-w-[560px] mx-auto w-full">
      <h2 className="text-[18px] font-bold text-neutral-950 dark:text-white mb-4">{t("push_notifications")}</h2>
      {scenarios.map(({ key, label, desc }) => (
        <div key={key} className="flex items-center justify-between p-4 border border-neutral-100 dark:border-neutral-700 rounded-xl bg-neutral-50 dark:bg-neutral-900">
          <div className="flex flex-col gap-0.5 flex-1 min-w-0 pr-3">
            <span className="text-[14px] font-semibold text-neutral-900 dark:text-white">{label}</span>
            <span className="text-[12px] text-neutral-400 dark:text-neutral-500">{desc}</span>
          </div>
          <Toggle checked={toggles[key]} onChange={() => setToggles((prev) => ({ ...prev, [key]: !prev[key] }))} />
        </div>
      ))}
    </div>
  );
}

/* ── Email Notifications detail panel ── */
function EmailNotificationsPanel() {
  const { t } = useLanguage();
  const isEs = t("language") === "Idioma";
  const [toggles, setToggles] = useState({
    newFollower: false,
    postLiked: false,
    commentReply: true,
    nationActivity: true,
    gameReminders: false,
    weeklyDigest: true,
  });

  const scenarios = [
    { key: "newFollower" as const, label: isEs ? "Nuevo seguidor" : "New Follower", desc: isEs ? "Email cuando alguien te sigue" : "Email when someone follows you" },
    { key: "postLiked" as const, label: isEs ? "Publicación con Me Gusta" : "Post Liked", desc: isEs ? "Email cuando dan me gusta a tu publicación" : "Email when someone likes your post" },
    { key: "commentReply" as const, label: isEs ? "Respuesta a comentario" : "Comment Reply", desc: isEs ? "Email cuando responden tu comentario" : "Email when someone replies to your comment" },
    { key: "nationActivity" as const, label: isEs ? "Actualizaciones de la nación" : "Nation Updates", desc: isEs ? "Noticias importantes de tus naciones" : "Important updates from your nations" },
    { key: "gameReminders" as const, label: isEs ? "Recordatorios de juegos" : "Game Start Reminders", desc: isEs ? "Email antes de juegos importantes" : "Email before important games start" },
    { key: "weeklyDigest" as const, label: isEs ? "Resumen semanal" : "Weekly Digest", desc: isEs ? "Un resumen de tu actividad semanal" : "A summary of your weekly activity" },
  ];

  return (
    <div className="flex flex-col gap-2 p-6 max-w-[560px] mx-auto w-full">
      <h2 className="text-[18px] font-bold text-neutral-950 dark:text-white mb-4">{t("email_notifications")}</h2>
      {scenarios.map(({ key, label, desc }) => (
        <div key={key} className="flex items-center justify-between p-4 border border-neutral-100 dark:border-neutral-700 rounded-xl bg-neutral-50 dark:bg-neutral-900">
          <div className="flex flex-col gap-0.5 flex-1 min-w-0 pr-3">
            <span className="text-[14px] font-semibold text-neutral-900 dark:text-white">{label}</span>
            <span className="text-[12px] text-neutral-400 dark:text-neutral-500">{desc}</span>
          </div>
          <Toggle checked={toggles[key]} onChange={() => setToggles((prev) => ({ ...prev, [key]: !prev[key] }))} />
        </div>
      ))}
    </div>
  );
}

/* ── Nation Memberships panel ── */
function NationMembershipsPanel() {
  const { t } = useLanguage();
  const isEs = t("language") === "Idioma";

  const ADMIN_IDS = new Set(["caniac-nation", "wolfpack-football-nation", "duke-basketball-nation"]);
  type SortMode = "all" | "admin" | "member";
  const [sortMode, setSortMode] = useState<SortMode>("all");

  const filtered = nationStats.filter((n) => {
    if (sortMode === "admin") return ADMIN_IDS.has(n.id);
    if (sortMode === "member") return !ADMIN_IDS.has(n.id);
    return true;
  });

  return (
    <div className="flex flex-col gap-4 p-6 max-w-[560px] mx-auto w-full">
      <h2 className="text-[18px] font-bold text-neutral-950 dark:text-white">{t("nation_memberships")}</h2>

      {/* Sort tabs */}
      <div className="flex gap-2">
        {(["all", "admin", "member"] as SortMode[]).map((mode) => {
          const labels = { all: isEs ? "Todos" : "All", admin: "Admin", member: isEs ? "Miembro" : "Member" };
          return (
            <button
              key={mode}
              onClick={() => setSortMode(mode)}
              className={`px-3 py-1.5 rounded-full text-[12px] font-semibold transition-colors ${
                sortMode === mode
                  ? "bg-red-600 text-white"
                  : "bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-700"
              }`}
            >
              {labels[mode]}
            </button>
          );
        })}
      </div>

      {filtered.map((nation) => {
        const isAdmin = ADMIN_IDS.has(nation.id);
        return (
          <div key={nation.id} className="flex items-center gap-3 p-4 border border-neutral-200 dark:border-neutral-700 rounded-xl bg-white dark:bg-neutral-900">
            <img
              src={nation.logo}
              alt={nation.name}
              className="w-10 h-10 rounded-full object-cover flex-shrink-0 border border-neutral-200 dark:border-neutral-700"
              onError={(e) => { (e.target as HTMLImageElement).src = `https://i.pravatar.cc/150?u=${nation.id}`; }}
            />
            <div className="flex-1 flex flex-col gap-0.5 min-w-0">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-[14px] font-semibold text-neutral-900 dark:text-white truncate">{nation.name}</span>
                {isAdmin && (
                  <span className="flex-shrink-0 text-[10px] font-bold bg-red-100 dark:bg-red-900/40 text-red-600 px-1.5 py-0.5 rounded-md uppercase tracking-wide">
                    Admin
                  </span>
                )}
              </div>
              <span className="text-[12px] text-neutral-400">{nation.league} · {(nation.members / 1000).toFixed(1)}K {t("members")}</span>
            </div>
            <button className="text-[13px] font-medium border border-neutral-200 dark:border-neutral-600 text-neutral-600 dark:text-neutral-300 px-4 py-1.5 rounded-full hover:bg-red-50 hover:text-red-600 hover:border-red-300 transition-colors flex-shrink-0">
              {t("leave")}
            </button>
          </div>
        );
      })}
    </div>
  );
}

/* ── Edit profile panel (functional) ── */
function EditProfilePanel() {
  const { user, updateUser } = useUser();
  const { t } = useLanguage();
  const fileRef = useRef<HTMLInputElement>(null);
  const isEs = t("language") === "Idioma";

  const [localUser, setLocalUser] = useState({
    name: user.name,
    username: user.username,
    bio: user.bio,
    avatar: user.avatar,
  });
  const [saved, setSaved] = useState(false);

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setLocalUser((prev) => ({ ...prev, avatar: ev.target?.result as string }));
    };
    reader.readAsDataURL(file);
  };

  const handleSave = () => {
    updateUser(localUser);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const fields = [
    { key: "name",     label: isEs ? "Nombre"    : "Display Name", placeholder: isEs ? "Tu nombre" : "Your name" },
    { key: "username", label: isEs ? "Usuario"   : "Username",     placeholder: "@username" },
    { key: "bio",      label: isEs ? "Biografía" : "Bio",          placeholder: isEs ? "Cuéntale al mundo sobre ti..." : "Tell the world about yourself..." },
  ] as const;

  return (
    <div className="flex flex-col gap-6 p-6 max-w-[560px] mx-auto w-full">
      <h2 className="text-[18px] font-bold text-neutral-950 dark:text-white">{t("edit_profile")}</h2>

      <div className="flex flex-col items-center gap-3">
        <div className="relative cursor-pointer" onClick={() => fileRef.current?.click()}>
          <img src={localUser.avatar} alt="avatar" className="w-20 h-20 rounded-full object-cover" />
          <span className="absolute bottom-0 right-0 w-7 h-7 bg-red-600 rounded-full flex items-center justify-center shadow">
            <i className="fa-solid fa-camera text-white text-[10px]" />
          </span>
        </div>
        <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleAvatarChange} />
        <button
          onClick={() => fileRef.current?.click()}
          className="text-[13px] text-red-600 font-medium hover:text-red-700 transition-colors"
        >
          {isEs ? "Cambiar Foto" : "Change Photo"}
        </button>
      </div>

      {fields.map(({ key, label, placeholder }) => (
        <div key={key} className="flex flex-col gap-1.5">
          <label className="text-[12px] font-semibold text-neutral-600 dark:text-neutral-400 uppercase tracking-wider">
            {label}
          </label>
          <input
            type="text"
            value={localUser[key]}
            placeholder={placeholder}
            onChange={(e) => setLocalUser((prev) => ({ ...prev, [key]: e.target.value }))}
            className="w-full border border-neutral-200 dark:border-neutral-700 rounded-xl px-3 py-2.5 text-[14px] text-neutral-900 dark:text-white bg-white dark:bg-neutral-900 focus:outline-none focus:border-red-400 transition-colors"
          />
        </div>
      ))}

      <button
        onClick={handleSave}
        data-testid="button-save-profile"
        className={`w-full h-10 font-semibold rounded-full text-[14px] transition-colors ${
          saved
            ? "bg-green-600 text-white"
            : "bg-red-600 hover:bg-red-700 text-white"
        }`}
      >
        {saved ? (isEs ? "¡Guardado!" : "Saved!") : t("save")}
      </button>
    </div>
  );
}

/* ── Detail panel router ── */
function DetailPanel({
  activeKey,
  state,
  setState,
}: {
  activeKey: string | null;
  state: SettingsState;
  setState: (s: Partial<SettingsState>) => void;
}) {
  const { t } = useLanguage();

  if (!activeKey) {
    return (
      <div className="flex flex-col items-center justify-center h-full gap-3 text-neutral-300 dark:text-neutral-700">
        <i className="fa-solid fa-gear text-[40px]" />
        <p className="text-[14px] font-medium text-neutral-400 dark:text-neutral-500">
          {t("language") === "Idioma" ? "Selecciona un ajuste para configurar" : "Select a setting to configure"}
        </p>
      </div>
    );
  }

  const panels: Record<string, JSX.Element> = {
    "edit-profile": <EditProfilePanel />,

    "email-password": (
      <div className="flex flex-col gap-6 p-6 max-w-[560px] mx-auto w-full">
        <h2 className="text-[18px] font-bold text-neutral-950 dark:text-white">{t("email_password")}</h2>
        {[
          { label: t("language") === "Idioma" ? "Correo Electrónico" : "Email Address", type: "email", placeholder: "your@email.com" },
          { label: t("language") === "Idioma" ? "Contraseña Actual" : "Current Password", type: "password", placeholder: "••••••••" },
          { label: t("language") === "Idioma" ? "Nueva Contraseña" : "New Password", type: "password", placeholder: "••••••••" },
          { label: t("language") === "Idioma" ? "Confirmar Contraseña" : "Confirm New Password", type: "password", placeholder: "••••••••" },
        ].map(({ label, type, placeholder }) => (
          <div key={label} className="flex flex-col gap-1.5">
            <label className="text-[12px] font-semibold text-neutral-600 dark:text-neutral-400 uppercase tracking-wider">{label}</label>
            <input
              type={type}
              placeholder={placeholder}
              className="w-full border border-neutral-200 dark:border-neutral-700 rounded-xl px-3 py-2.5 text-[14px] bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white focus:outline-none focus:border-red-400 transition-colors"
            />
          </div>
        ))}
        <button className="w-full h-10 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-full text-[14px] transition-colors">
          {t("save")}
        </button>
      </div>
    ),

    "linked-accounts": (
      <div className="flex flex-col gap-4 p-6 max-w-[560px] mx-auto w-full">
        <h2 className="text-[18px] font-bold text-neutral-950 dark:text-white">{t("linked_accounts")}</h2>
        {[
          { icon: "fa-brands fa-google", label: "Google", connected: true, color: "text-red-500" },
          { icon: "fa-brands fa-apple", label: "Apple", connected: false, color: "text-neutral-900 dark:text-white" },
          { icon: "fa-brands fa-x-twitter", label: "X (Twitter)", connected: true, color: "text-neutral-900 dark:text-white" },
          { icon: "fa-brands fa-instagram", label: "Instagram", connected: false, color: "text-pink-600" },
        ].map(({ icon, label, connected, color }) => (
          <div key={label} className="flex items-center justify-between p-4 border border-neutral-200 dark:border-neutral-700 rounded-xl bg-white dark:bg-neutral-900">
            <div className="flex items-center gap-3">
              <i className={`${icon} text-[20px] ${color}`} />
              <span className="text-[14px] font-medium text-neutral-900 dark:text-white">{label}</span>
            </div>
            <button className={`text-[13px] font-semibold px-4 py-1.5 rounded-full transition-colors ${
              connected
                ? "border border-neutral-200 dark:border-neutral-600 text-neutral-600 dark:text-neutral-300 hover:bg-red-50 hover:text-red-600 hover:border-red-300"
                : "bg-red-600 text-white hover:bg-red-700"
            }`}>
              {connected
                ? (t("language") === "Idioma" ? "Desconectar" : "Disconnect")
                : (t("language") === "Idioma" ? "Conectar" : "Connect")}
            </button>
          </div>
        ))}
      </div>
    ),

    "nation-memberships": <NationMembershipsPanel />,

    "notifications-push": <PushNotificationsPanel />,

    "notifications-email": <EmailNotificationsPanel />,

    "dark-mode": <DarkModePanel />,

    "language": <LanguagePanel />,

    "privacy": (
      <div className="flex flex-col gap-4 p-6 max-w-[560px] mx-auto w-full">
        <h2 className="text-[18px] font-bold text-neutral-950 dark:text-white">{t("privacy_security")}</h2>
        {[
          { key: "privateAccount" as keyof SettingsState, label: t("private_account"), desc: t("language") === "Idioma" ? "Solo los seguidores aprobados pueden ver tus publicaciones" : "Only approved followers can see your posts" },
          { key: "twoFactor" as keyof SettingsState, label: t("two_factor"), desc: t("language") === "Idioma" ? "Añade una capa extra de seguridad" : "Add an extra layer of security to your account" },
        ].map(({ key, label, desc }) => (
          <div key={key} className="flex items-center justify-between p-4 border border-neutral-100 dark:border-neutral-700 rounded-xl bg-neutral-50 dark:bg-neutral-900">
            <div className="flex flex-col gap-0.5">
              <span className="text-[14px] font-semibold text-neutral-900 dark:text-white">{label}</span>
              <span className="text-[12px] text-neutral-400 dark:text-neutral-500">{desc}</span>
            </div>
            <Toggle checked={state[key] as boolean} onChange={() => setState({ [key]: !state[key] })} />
          </div>
        ))}
        {[
          { label: t("blocked_users") },
          { label: t("language") === "Idioma" ? "Datos y Privacidad" : "Data & Privacy" },
        ].map(({ label }) => (
          <button key={label} className="flex items-center justify-between p-4 border border-neutral-200 dark:border-neutral-700 rounded-xl hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors bg-white dark:bg-neutral-900">
            <span className="text-[14px] font-medium text-neutral-900 dark:text-white">{label}</span>
            <i className="fa-solid fa-chevron-right text-[12px] text-neutral-400" />
          </button>
        ))}
      </div>
    ),

    "help": (
      <div className="flex flex-col gap-4 p-6 max-w-[560px] mx-auto w-full">
        <h2 className="text-[18px] font-bold text-neutral-950 dark:text-white">{t("help_support")}</h2>
        {[
          { icon: "fa-solid fa-bug", label: t("language") === "Idioma" ? "Reportar Problema" : "Report a Problem", desc: t("language") === "Idioma" ? "Cuéntanos sobre un error" : "Tell us about a bug or issue" },
          { icon: "fa-solid fa-headset", label: t("language") === "Idioma" ? "Contactar Soporte" : "Contact Support", desc: t("language") === "Idioma" ? "Obtén ayuda de nuestro equipo" : "Get help from our team" },
          { icon: "fa-solid fa-circle-info", label: t("about"), desc: "v2.4.1 · Terms & Privacy" },
        ].map(({ icon, label, desc }) => (
          <button key={label} className="flex items-center gap-4 p-4 border border-neutral-200 dark:border-neutral-700 rounded-xl hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors text-left bg-white dark:bg-neutral-900">
            <div className="w-10 h-10 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center flex-shrink-0">
              <i className={`${icon} text-[16px] text-neutral-600 dark:text-neutral-400`} />
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-[14px] font-semibold text-neutral-900 dark:text-white">{label}</span>
              <span className="text-[12px] text-neutral-400 dark:text-neutral-500">{desc}</span>
            </div>
            <i className="fa-solid fa-chevron-right text-[12px] text-neutral-400 ml-auto" />
          </button>
        ))}
      </div>
    ),
  };

  return panels[activeKey] ?? panels["edit-profile"];
}

/* ── Settings nav item ── */
function SettingsNavItem({
  icon, label, sublabel, active, onClick, toggle, danger,
}: {
  icon: string; label: string; sublabel?: string; active?: boolean;
  onClick: () => void; toggle?: { checked: boolean; onChange: () => void }; danger?: boolean;
}) {
  return (
    <div
      onClick={onClick}
      role="button"
      className={`w-full flex items-center justify-between px-4 py-3 border-b border-neutral-100 dark:border-neutral-800 transition-colors cursor-pointer select-none ${
        active ? "bg-red-50 dark:bg-red-950/20" : "hover:bg-neutral-50 dark:hover:bg-neutral-800/50"
      }`}
    >
      <div className="flex items-center gap-3">
        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${danger ? "bg-red-100 dark:bg-red-900/40" : "bg-neutral-100 dark:bg-neutral-800"}`}>
          <i className={`${icon} text-[13px] ${danger ? "text-red-600" : active ? "text-red-600" : "text-neutral-600 dark:text-neutral-400"}`} />
        </div>
        <div className="flex flex-col gap-0.5">
          <span className={`text-[14px] font-medium ${danger ? "text-red-600" : active ? "text-red-600 font-semibold" : "text-neutral-900 dark:text-white"}`}>
            {label}
          </span>
          {sublabel && <span className="text-[11px] text-neutral-400 dark:text-neutral-500">{sublabel}</span>}
        </div>
      </div>
      {toggle ? (
        <div onClick={(e) => { e.stopPropagation(); toggle.onChange(); }}>
          <Toggle checked={toggle.checked} onChange={toggle.onChange} />
        </div>
      ) : (
        <i className={`fa-solid fa-chevron-right text-[11px] ${active ? "text-red-400" : "text-neutral-300 dark:text-neutral-600"}`} />
      )}
    </div>
  );
}

/* ── Profile card at top of settings ── */
function SettingsProfileCard({ onViewProfile }: { onViewProfile: () => void }) {
  const { t } = useLanguage();
  const { user } = useUser();
  const [showDropdown, setShowDropdown] = useState(false);

  const profiles = [
    { id: "brandon-hayes", name: user.name, username: user.username, avatar: user.avatar, active: true },
    { id: "lebron", name: "LeBron James", username: "@kingjames", avatar: "https://cdn.nba.com/headshots/nba/latest/1040x760/2544.png", active: false },
  ];

  return (
    <div className="relative flex items-center justify-between px-4 py-4 border-b border-neutral-100 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900">
      <div className="flex items-center gap-3 min-w-0">
        <div className="w-12 h-12 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center flex-shrink-0 overflow-hidden border-2 border-neutral-200 dark:border-neutral-700">
          <img src={user.avatar} alt={user.name} className="w-full h-full rounded-full object-cover" />
        </div>
        <div className="flex flex-col gap-0.5 min-w-0">
          <span className="text-[15px] font-bold text-neutral-950 dark:text-white truncate">{user.name}</span>
          <span className="text-[12px] text-neutral-500 dark:text-neutral-400">{user.username}</span>
        </div>
      </div>
      <div className="flex items-center gap-2 flex-shrink-0">
        <button
          onClick={onViewProfile}
          className="text-[12px] font-semibold text-red-600 border border-red-200 dark:border-red-800 px-3 py-1.5 rounded-full hover:bg-red-50 dark:hover:bg-red-900/30 transition-colors"
        >
          {t("view_profile")}
        </button>
        <button
          onClick={() => setShowDropdown((v) => !v)}
          className="w-8 h-8 rounded-full bg-neutral-200 dark:bg-neutral-700 hover:bg-neutral-300 dark:hover:bg-neutral-600 flex items-center justify-center transition-colors"
          aria-label={t("switch_profile")}
        >
          <i className="fa-solid fa-chevron-down text-[10px] text-neutral-600 dark:text-neutral-300" />
        </button>
      </div>
      {showDropdown && (
        <div className="absolute right-4 top-full mt-1 w-[220px] bg-white dark:bg-neutral-900 rounded-2xl shadow-xl border border-neutral-200 dark:border-neutral-700 z-50 overflow-hidden">
          <div className="px-3 py-2 border-b border-neutral-100 dark:border-neutral-800">
            <span className="text-[11px] font-semibold text-neutral-400 dark:text-neutral-500 uppercase tracking-wider">{t("switch_profile")}</span>
          </div>
          {profiles.map((p) => (
            <button
              key={p.id}
              onClick={() => setShowDropdown(false)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors text-left ${p.active ? "bg-red-50/40 dark:bg-red-950/20" : ""}`}
            >
              <div className="w-8 h-8 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center overflow-hidden flex-shrink-0">
                {p.avatar ? (
                  <img src={p.avatar} alt={p.name} className="w-full h-full object-cover" />
                ) : (
                  <i className="fa-solid fa-circle-user text-[20px] text-neutral-400" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[13px] font-semibold text-neutral-900 dark:text-white truncate">{p.name}</p>
                <p className="text-[11px] text-neutral-400 dark:text-neutral-500">{p.username}</p>
              </div>
              {p.active && <i className="fa-solid fa-circle-check text-[12px] text-red-600 flex-shrink-0" />}
            </button>
          ))}
          <div className="border-t border-neutral-100 dark:border-neutral-800 px-3 py-2.5">
            <button className="w-full flex items-center gap-2 text-[13px] text-red-600 font-semibold hover:text-red-700 transition-colors">
              <i className="fa-solid fa-plus text-[11px]" />
              {t("add_account")}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ── The main nav list ── */
function SettingsNav({
  activeKey,
  onSelect,
  state,
  setState,
  onViewProfile,
}: {
  activeKey: string | null;
  onSelect: (key: string) => void;
  state: SettingsState;
  setState: (s: Partial<SettingsState>) => void;
  onViewProfile: () => void;
}) {
  const { t } = useLanguage();
  const { mode, setMode } = useTheme();

  return (
    <div className="flex flex-col overflow-y-auto">
      <SettingsProfileCard onViewProfile={onViewProfile} />

      <div className="px-4 pt-4 pb-1">
        <span className="text-[11px] font-semibold text-neutral-400 dark:text-neutral-500 uppercase tracking-widest">{t("account")}</span>
      </div>
      <SettingsNavItem icon="fa-solid fa-user-pen" label={t("edit_profile")} active={activeKey === "edit-profile"} onClick={() => onSelect("edit-profile")} />
      <SettingsNavItem icon="fa-solid fa-lock" label={t("email_password")} active={activeKey === "email-password"} onClick={() => onSelect("email-password")} />
      <SettingsNavItem icon="fa-solid fa-link" label={t("linked_accounts")} active={activeKey === "linked-accounts"} onClick={() => onSelect("linked-accounts")} />
      <SettingsNavItem icon="fa-solid fa-flag" label={t("nation_memberships")} active={activeKey === "nation-memberships"} onClick={() => onSelect("nation-memberships")} />

      <div className="px-4 pt-4 pb-1">
        <span className="text-[11px] font-semibold text-neutral-400 dark:text-neutral-500 uppercase tracking-widest">{t("notifications")}</span>
      </div>
      <SettingsNavItem icon="fa-solid fa-bell" label={t("push_notifications")} active={activeKey === "notifications-push"} onClick={() => onSelect("notifications-push")} />
      <SettingsNavItem icon="fa-solid fa-envelope" label={t("email_notifications")} active={activeKey === "notifications-email"} onClick={() => onSelect("notifications-email")} />

      <div className="px-4 pt-4 pb-1">
        <span className="text-[11px] font-semibold text-neutral-400 dark:text-neutral-500 uppercase tracking-widest">{t("appearance")}</span>
      </div>
      <SettingsNavItem
        icon={mode === "dark" ? "fa-solid fa-moon" : mode === "system" ? "fa-solid fa-circle-half-stroke" : "fa-solid fa-sun"}
        label={t("dark_mode")}
        sublabel={mode === "dark" ? t("theme_dark") : mode === "system" ? t("theme_system") : t("theme_light")}
        active={activeKey === "dark-mode"}
        onClick={() => onSelect("dark-mode")}
      />
      <SettingsNavItem icon="fa-solid fa-language" label={t("language")} active={activeKey === "language"} onClick={() => onSelect("language")} />

      <div className="px-4 pt-4 pb-1">
        <span className="text-[11px] font-semibold text-neutral-400 dark:text-neutral-500 uppercase tracking-widest">{t("privacy_security")}</span>
      </div>
      <SettingsNavItem icon="fa-solid fa-user-shield" label={t("private_account")} active={false} onClick={() => onSelect("privacy")}
        toggle={{ checked: state.privateAccount, onChange: () => setState({ privateAccount: !state.privateAccount }) }} />
      <SettingsNavItem icon="fa-solid fa-shield-halved" label={t("two_factor")} active={false} onClick={() => onSelect("privacy")}
        toggle={{ checked: state.twoFactor, onChange: () => setState({ twoFactor: !state.twoFactor }) }} />
      <SettingsNavItem icon="fa-solid fa-ban" label={t("blocked_users")} active={activeKey === "privacy"} onClick={() => onSelect("privacy")} />

      <div className="px-4 pt-4 pb-1">
        <span className="text-[11px] font-semibold text-neutral-400 dark:text-neutral-500 uppercase tracking-widest">{t("help_support")}</span>
      </div>
      <SettingsNavItem icon="fa-solid fa-circle-question" label={t("help_center")} active={activeKey === "help"} onClick={() => onSelect("help")} />
      <SettingsNavItem icon="fa-solid fa-circle-info" label={t("about")} sublabel="v2.4.1" active={activeKey === "help"} onClick={() => onSelect("help")} />

      <div className="px-4 pt-4 pb-1" />
      <SettingsNavItem icon="fa-solid fa-right-from-bracket" label={t("sign_out")} danger active={false} onClick={() => {}} />
      <div className="h-6" />
    </div>
  );
}

export function Settings(): JSX.Element {
  const [, navigate] = useLocation();
  const { t } = useLanguage();
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const [state, setStateRaw] = useState<SettingsState>({
    pushNotifications: true,
    emailNotifications: false,
    gameAlerts: true,
    privateAccount: false,
    twoFactor: false,
  });

  const setState = (partial: Partial<SettingsState>) =>
    setStateRaw((prev) => ({ ...prev, ...partial }));

  const handleMobileSelect = (key: string) => setActiveKey(key);

  return (
    <>
      {/* ─── MOBILE ─── */}
      <div className="flex lg:hidden flex-col w-full min-h-screen bg-white dark:bg-neutral-950 pb-[56px]">
        {activeKey ? (
          <>
            <div className="sticky top-0 z-40 bg-white dark:bg-neutral-950 border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-between px-4 h-12">
              <button
                onClick={() => setActiveKey(null)}
                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
              >
                <i className="fa-solid fa-chevron-left text-[13px] text-neutral-800 dark:text-white" />
              </button>
              <span className="text-[15px] font-bold text-neutral-950 dark:text-white">{t("settings")}</span>
              <div className="w-8" />
            </div>
            <DetailPanel activeKey={activeKey} state={state} setState={setState} />
          </>
        ) : (
          <>
            <div className="sticky top-0 z-40 bg-white dark:bg-neutral-950 border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-between px-4 h-12">
              <button
                onClick={() => window.history.back()}
                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
              >
                <i className="fa-solid fa-chevron-left text-[13px] text-neutral-800 dark:text-white" />
              </button>
              <span className="text-[15px] font-bold text-neutral-950 dark:text-white">{t("settings")}</span>
              <div className="w-8" />
            </div>
            <SettingsNav
              activeKey={activeKey}
              onSelect={handleMobileSelect}
              state={state}
              setState={setState}
              onViewProfile={() => navigate("/profile/fanbudi-media")}
            />
          </>
        )}
        <div className="fixed bottom-0 left-0 w-full z-50">
          <MobileNavigationSection />
        </div>
      </div>

      {/* ─── DESKTOP ─── */}
      <div className="hidden lg:flex flex-col w-full min-h-screen bg-white dark:bg-neutral-950">
        <div className="fixed top-0 left-0 right-0 z-50 bg-white dark:bg-neutral-950">
          <DesktopNav />
        </div>
        <div className="flex fixed top-[72px] left-0 right-0 bottom-0 bg-neutral-100 dark:bg-neutral-900 justify-center overflow-hidden">
          <div className="flex w-full max-w-[1440px] bg-white dark:bg-neutral-950 min-h-0">
            <div className="w-[356px] flex-shrink-0 border-r border-neutral-200 dark:border-neutral-800 flex flex-col min-h-0 overflow-hidden">
              <div className="flex items-center justify-between px-4 h-12 border-b border-neutral-200 dark:border-neutral-800 flex-shrink-0">
                <button
                  onClick={() => window.history.back()}
                  className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                >
                  <i className="fa-solid fa-chevron-left text-[13px] text-neutral-800 dark:text-white" />
                </button>
                <span className="text-[14px] font-bold text-neutral-950 dark:text-white">{t("settings")}</span>
                <div className="w-8" />
              </div>
              <SettingsNav
                activeKey={activeKey}
                onSelect={setActiveKey}
                state={state}
                setState={setState}
                onViewProfile={() => navigate("/profile/fanbudi-media")}
              />
            </div>
            <div className="flex-1 min-w-0 overflow-y-auto flex flex-col bg-white dark:bg-neutral-950">
              <DetailPanel activeKey={activeKey} state={state} setState={setState} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
