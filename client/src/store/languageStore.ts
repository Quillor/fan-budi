import { createContext, useContext } from "react";

export type Language = "en" | "es";

/* ─────────────────────────────────────────────────────────────
   Translation keys — extend as needed
───────────────────────────────────────────────────────────── */
const translations = {
  en: {
    /* Nav */
    home: "Home",
    play: "Play",
    games: "Games",
    nations: "Nations",
    messages: "Messages",
    search: "Search",
    alerts: "Alerts",
    create: "Create",
    settings: "Settings",
    notifications: "Notifications",

    /* Feed */
    following: "Following",
    for_you: "For You",
    see_all: "See All",
    view_all: "View All",
    trending: "Trending",
    share: "Share",
    comment: "Comment",
    like: "Like",
    reply: "Reply",
    post: "Post",
    posts: "Posts",
    replies: "Replies",
    media: "Media",

    /* Profile */
    follow: "Follow",
    unfollow: "Unfollow",
    followers: "Followers",
    following_count: "Following",
    view_profile: "View Profile",
    profile: "Profile",
    profile_joined: "Joined",
    nation: "Nation",
    edit_profile: "Edit Profile",

    /* Nations */
    join: "Join",
    joined: "Joined",
    leave: "Leave",
    members: "Members",
    member: "Member",
    view_nation: "View Nation",

    /* Settings */
    account: "Account",
    appearance: "Appearance",
    privacy_security: "Privacy & Security",
    help_support: "Help & Support",
    dark_mode: "Dark Mode",
    language: "Language",
    push_notifications: "Push Notifications",
    email_notifications: "Email Notifications",
    game_alerts: "Game Alerts",
    private_account: "Private Account",
    two_factor: "Two-Factor Auth",
    blocked_users: "Blocked Users",
    help_center: "Help Center",
    about: "About Fan Budi",
    sign_out: "Sign Out",
    email_password: "Email & Password",
    linked_accounts: "Linked Accounts",
    nation_memberships: "Nation Memberships",
    theme_light: "Light",
    theme_dark: "Dark",
    theme_system: "Follow Device",
    switch_profile: "Switch Profile",
    add_account: "Add account",

    /* Search */
    search_placeholder: "Search with Fan Budi AI...",
    search_fn: "Search Fan Budi",
    recent_search: "Recent Search",
    suggested: "Suggested",
    see_all_results: "See all search results",

    /* Notifications */
    new: "new",
    see_all_notifications: "See all notifications",
    unread: "Unread",
    earlier: "Earlier",
    mark_all_read: "Mark all read",

    /* Auth / misc */
    back: "Back",
    cancel: "Cancel",
    save: "Save",
    done: "Done",
    on: "On",
    off: "Off",
    version: "Version",
    english: "English (US)",
    spanish: "Spanish (ES)",

    /* Games */
    live: "LIVE",
    final: "FINAL",
    upcoming: "UPCOMING",
    today: "Today",
    schedule: "Schedule",
    standings: "Standings",
    stats: "Stats",

    /* Post actions */
    what_on_mind: "What's on your mind?",
    add_to_post: "Add to post",

    /* Post badges / labels */
    verified: "Verified",
    sponsored: "Sponsored",
    athlete: "Athlete",
    mvp: "MVP",

    /* Feed CTAs */
    view_trending_topics: "View trending topics",
    see_all_posts_about: "See all posts about this",
    suggested_profile: "Suggested profile to follow",
    join_event: "Join",
    sign_up: "Sign up",

    /* Common UI */
    following_feed: "Following",
    home_feed: "Home Feed",
  },

  es: {
    /* Nav */
    home: "Inicio",
    play: "Jugar",
    games: "Juegos",
    nations: "Naciones",
    messages: "Mensajes",
    search: "Buscar",
    alerts: "Alertas",
    create: "Crear",
    settings: "Ajustes",
    notifications: "Notificaciones",

    /* Feed */
    following: "Siguiendo",
    for_you: "Para Ti",
    see_all: "Ver Todo",
    view_all: "Ver Todo",
    trending: "Tendencias",
    share: "Compartir",
    comment: "Comentar",
    like: "Me Gusta",
    reply: "Responder",
    post: "Publicar",
    posts: "Publicaciones",
    replies: "Respuestas",
    media: "Multimedia",

    /* Profile */
    follow: "Seguir",
    unfollow: "Dejar de Seguir",
    followers: "Seguidores",
    following_count: "Siguiendo",
    view_profile: "Ver Perfil",
    profile: "Perfil",
    profile_joined: "Se Unió",
    nation: "Nación",
    edit_profile: "Editar Perfil",

    /* Nations */
    join: "Unirse",
    joined: "Unido",
    leave: "Salir",
    members: "Miembros",
    member: "Miembro",
    view_nation: "Ver Nación",

    /* Settings */
    account: "Cuenta",
    appearance: "Apariencia",
    privacy_security: "Privacidad y Seguridad",
    help_support: "Ayuda y Soporte",
    dark_mode: "Modo Oscuro",
    language: "Idioma",
    push_notifications: "Notificaciones Push",
    email_notifications: "Notificaciones por Email",
    game_alerts: "Alertas de Juegos",
    private_account: "Cuenta Privada",
    two_factor: "Autenticación de Dos Factores",
    blocked_users: "Usuarios Bloqueados",
    help_center: "Centro de Ayuda",
    about: "Sobre Fan Budi",
    sign_out: "Cerrar Sesión",
    email_password: "Email y Contraseña",
    linked_accounts: "Cuentas Vinculadas",
    nation_memberships: "Membresías de Naciones",
    theme_light: "Claro",
    theme_dark: "Oscuro",
    theme_system: "Seguir Dispositivo",
    switch_profile: "Cambiar Perfil",
    add_account: "Agregar cuenta",

    /* Search */
    search_placeholder: "Busca con Fan Budi IA...",
    search_fn: "Buscar en Fan Budi",
    recent_search: "Búsqueda Reciente",
    suggested: "Sugeridos",
    see_all_results: "Ver todos los resultados",

    /* Notifications */
    new: "nuevo",
    see_all_notifications: "Ver todas las notificaciones",
    unread: "No leídas",
    earlier: "Anteriores",
    mark_all_read: "Marcar todo leído",

    /* Auth / misc */
    back: "Volver",
    cancel: "Cancelar",
    save: "Guardar",
    done: "Hecho",
    on: "Activado",
    off: "Desactivado",
    version: "Versión",
    english: "Inglés (EE. UU.)",
    spanish: "Español (ES)",

    /* Games */
    live: "EN VIVO",
    final: "FINAL",
    upcoming: "PRÓXIMO",
    today: "Hoy",
    schedule: "Calendario",
    standings: "Clasificación",
    stats: "Estadísticas",

    /* Post actions */
    what_on_mind: "¿Qué estás pensando?",
    add_to_post: "Añadir a publicación",

    /* Post badges / labels */
    verified: "Verificado",
    sponsored: "Patrocinado",
    athlete: "Atleta",
    mvp: "MVP",

    /* Feed CTAs */
    view_trending_topics: "Ver temas en tendencia",
    see_all_posts_about: "Ver todas las publicaciones sobre esto",
    suggested_profile: "Perfil sugerido para seguir",
    join_event: "Unirse",
    sign_up: "Registrarse",

    /* Common UI */
    following_feed: "Siguiendo",
    home_feed: "Inicio",
  },
} as const;

export type TranslationKey = keyof typeof translations.en;

interface LanguageContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: TranslationKey) => string;
}

export const LanguageContext = createContext<LanguageContextValue>({
  language: "en",
  setLanguage: () => {},
  t: (key) => translations.en[key],
});

export function useLanguage() {
  return useContext(LanguageContext);
}

export function makeT(lang: Language) {
  return (key: TranslationKey): string =>
    (translations[lang] as Record<string, string>)[key] ?? (translations.en as Record<string, string>)[key] ?? key;
}

export { translations };
