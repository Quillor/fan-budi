import { useState, useMemo, useEffect } from "react";
import { useLocation } from "wouter";
import { useLanguage } from "@/store/languageStore";
import { nations, type NationData } from "@/data/nations";
import { profiles, type Profile } from "@/data/profiles";

const LANG_OPTIONS = [
  { code: "en" as const, label: "EN", flag: "🇺🇸" },
  { code: "es" as const, label: "ES", flag: "🇪🇸" },
];

const LEAGUES = [
  {
    id: "NHL",
    name: "NHL",
    fullName: { en: "National Hockey League", es: "Liga Nacional de Hockey" },
    image: "https://media.d3.nhle.com/image/private/t_ratio16_9-size20/f_auto/prd/dotkhskak5gy65qwcisv.jpg",
    color: "#000000",
    icon: "fa-solid fa-hockey-puck",
  },
  {
    id: "NBA",
    name: "NBA",
    fullName: { en: "National Basketball Association", es: "Asociación Nacional de Baloncesto" },
    image: "https://cdn.nba.com/teams/uploads/sites/1610612744/2026/01/feat-image-all-star-starter-20260119.png",
    color: "#1D428A",
    icon: "fa-solid fa-basketball",
  },
  {
    id: "ACC",
    name: "ACC",
    fullName: { en: "Atlantic Coast Conference", es: "Conferencia de la Costa Atlántica" },
    image: "https://images.sidearmdev.com/resize?url=https%3A%2F%2Fdxbhsrqyrr690.cloudfront.net%2Fsidearm.nextgen.sites%2Fgoduke.com%2Fimages%2F2025%2F1%2F10%2F2024-25_MBB_vs_Pitt_-_Flagg_dunk1_16x9.jpg&height=300&type=webp",
    color: "#013CA6",
    icon: "fa-solid fa-football",
  },
];

const COMMUNITY_TO_NATION: Record<string, string> = {
  "Carolina Hurricanes": "caniac-nation",
  "Caniacs Nation": "caniac-nation",
  "Duke Nation": "duke-basketball-nation",
  "Duke Basketball Nation": "duke-basketball-nation",
  "Laker Nation": "laker-nation",
  "Warrior Nation": "warrior-nation",
  "Wolfpack Football Nation": "wolfpack-football-nation",
  "Clemson Nation": "clemson-nation",
  "Hokie Nation": "hokie-nation",
  "Tarheel Nation": "tarheel-nation",
  "Calgary Flames": "calgary-flames",
};

const STEPS = [
  { num: 2, labelEn: "Profile", labelEs: "Perfil" },
  { num: 3, labelEn: "Leagues", labelEs: "Ligas" },
  { num: 4, labelEn: "Nations", labelEs: "Naciones" },
  { num: 5, labelEn: "Follow", labelEs: "Seguir" },
];

function LanguageToggle() {
  const { language, setLanguage } = useLanguage();
  return (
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
  );
}

function ProgressStepper({ current }: { current: number }) {
  const { language } = useLanguage();
  const isEn = language === "en";
  return (
    <div className="flex items-center justify-center gap-1 px-4 py-3">
      {STEPS.map((s, i) => {
        const isActive = s.num === current;
        const isDone = s.num < current;
        return (
          <div key={s.num} className="flex items-center gap-1">
            {i > 0 && (
              <div className={`w-6 h-0.5 rounded-full transition-colors ${isDone ? "bg-red-500" : "bg-neutral-200 dark:bg-neutral-700"}`} />
            )}
            <div className="flex items-center gap-1.5">
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold transition-all ${
                  isDone
                    ? "bg-red-600 text-white"
                    : isActive
                    ? "bg-red-600 text-white ring-2 ring-red-300 dark:ring-red-800"
                    : "bg-neutral-200 dark:bg-neutral-700 text-neutral-400 dark:text-neutral-500"
                }`}
              >
                {isDone ? <i className="fa-solid fa-check text-[9px]" /> : s.num - 1}
              </div>
              <span className={`text-[10px] font-semibold hidden sm:inline ${
                isActive ? "text-red-600 dark:text-red-400" : isDone ? "text-neutral-600 dark:text-neutral-300" : "text-neutral-400 dark:text-neutral-500"
              }`}>
                {isEn ? s.labelEn : s.labelEs}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function StepProfile({ name, setName, username, setUsername }: {
  name: string; setName: (v: string) => void;
  username: string; setUsername: (v: string) => void;
}) {
  const { language } = useLanguage();
  const isEn = language === "en";
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);

  function handleAvatarChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setAvatarPreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  }

  return (
    <div className="flex-1 flex flex-col items-center justify-center px-5">
      <div className="w-full max-w-sm">
        <h2 className="text-xl font-bold text-neutral-900 dark:text-white text-center mb-1">
          {isEn ? "Set up your profile" : "Configura tu perfil"}
        </h2>
        <p className="text-sm text-neutral-500 dark:text-neutral-400 text-center mb-8">
          {isEn ? "Tell us a bit about yourself" : "Cuéntanos un poco sobre ti"}
        </p>

        <div className="flex justify-center mb-8">
          <label className="relative cursor-pointer group">
            <div className="w-24 h-24 rounded-full bg-neutral-100 dark:bg-neutral-800 border-2 border-dashed border-neutral-300 dark:border-neutral-600 flex items-center justify-center overflow-hidden group-hover:border-red-400 transition-colors">
              {avatarPreview ? (
                <img src={avatarPreview} alt="Avatar" className="w-full h-full object-cover" />
              ) : (
                <i className="fa-solid fa-camera text-2xl text-neutral-400 dark:text-neutral-500" />
              )}
            </div>
            <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-red-600 flex items-center justify-center shadow-lg">
              <i className="fa-solid fa-plus text-white text-xs" />
            </div>
            <input type="file" accept="image/*" className="hidden" onChange={handleAvatarChange} data-testid="input-avatar" />
          </label>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-neutral-600 dark:text-neutral-400 mb-1.5">
              {isEn ? "Display Name" : "Nombre"}
            </label>
            <input
              data-testid="input-display-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={isEn ? "Your name" : "Tu nombre"}
              className="w-full h-11 px-4 rounded-xl border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-sm text-neutral-900 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-neutral-500 outline-none focus:border-red-500 transition-colors"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-neutral-600 dark:text-neutral-400 mb-1.5">
              {isEn ? "Username" : "Nombre de usuario"}
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-neutral-400">@</span>
              <input
                data-testid="input-username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, ""))}
                placeholder={isEn ? "username" : "usuario"}
                className="w-full h-11 pl-8 pr-4 rounded-xl border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-sm text-neutral-900 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-neutral-500 outline-none focus:border-red-500 transition-colors"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StepLeagues({ selected, setSelected }: {
  selected: string[]; setSelected: (v: string[]) => void;
}) {
  const { language } = useLanguage();
  const isEn = language === "en";

  function toggle(id: string) {
    setSelected(
      selected.includes(id)
        ? selected.filter((l) => l !== id)
        : [...selected, id]
    );
  }

  return (
    <div className="flex-1 flex flex-col items-center px-5 overflow-y-auto">
      <div className="w-full max-w-md pt-2 pb-6">
        <h2 className="text-xl font-bold text-neutral-900 dark:text-white text-center mb-1">
          {isEn ? "Pick your leagues" : "Elige tus ligas"}
        </h2>
        <p className="text-sm text-neutral-500 dark:text-neutral-400 text-center mb-6">
          {isEn ? "Select the leagues you follow" : "Selecciona las ligas que sigues"}
        </p>

        <div className="grid gap-4">
          {LEAGUES.map((league) => {
            const isSelected = selected.includes(league.id);
            return (
              <button
                key={league.id}
                data-testid={`league-card-${league.id}`}
                onClick={() => toggle(league.id)}
                className={`relative overflow-hidden rounded-2xl h-32 w-full text-left transition-all ${
                  isSelected ? "ring-3 ring-red-500 shadow-lg shadow-red-500/10" : "ring-1 ring-neutral-200 dark:ring-neutral-700"
                }`}
              >
                <img
                  src={league.image}
                  alt={league.name}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
                <div className="relative z-10 h-full flex flex-col justify-between p-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-xl font-black text-white tracking-tight">{league.name}</p>
                      <p className="text-xs text-white/70 mt-0.5">{isEn ? league.fullName.en : league.fullName.es}</p>
                    </div>
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center transition-all ${
                      isSelected ? "bg-red-600" : "bg-white/20 backdrop-blur-sm"
                    }`}>
                      {isSelected
                        ? <i className="fa-solid fa-check text-white text-xs" />
                        : <i className={`${league.icon} text-white/70 text-xs`} />}
                    </div>
                  </div>
                  <p className="text-[11px] text-white/60">
                    {nations.filter((n) => n.league === league.id).length} {isEn ? "nations" : "naciones"}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function StepNations({ selectedLeagues, selectedNations, setSelectedNations }: {
  selectedLeagues: string[];
  selectedNations: string[];
  setSelectedNations: (v: string[]) => void;
}) {
  const { language } = useLanguage();
  const isEn = language === "en";

  const availableNations = useMemo(
    () => selectedLeagues.length > 0 ? nations.filter((n) => selectedLeagues.includes(n.league)) : nations,
    [selectedLeagues]
  );

  const recommendations = useMemo(() => {
    if (selectedNations.length === 0) return [];
    const selectedSet = new Set(selectedNations);
    return availableNations
      .filter((n) => !selectedSet.has(n.id))
      .slice(0, 3);
  }, [selectedNations, availableNations]);

  function toggle(id: string) {
    setSelectedNations(
      selectedNations.includes(id)
        ? selectedNations.filter((n) => n !== id)
        : [...selectedNations, id]
    );
  }

  return (
    <div className="flex-1 flex flex-col items-center px-5 overflow-y-auto">
      <div className="w-full max-w-md pt-2 pb-6">
        <h2 className="text-xl font-bold text-neutral-900 dark:text-white text-center mb-1">
          {isEn ? "Join your nations" : "Únete a tus naciones"}
        </h2>
        <p className="text-sm text-neutral-500 dark:text-neutral-400 text-center mb-6">
          {isEn ? "Pick the fan communities you want to join" : "Elige las comunidades de fans a las que quieres unirte"}
        </p>

        {recommendations.length > 0 && (
          <div className="mb-6">
            <p className="text-xs font-bold text-red-600 dark:text-red-400 uppercase tracking-wider mb-3">
              <i className="fa-solid fa-wand-magic-sparkles mr-1.5" />
              {isEn ? "Recommended for you" : "Recomendado para ti"}
            </p>
            <div className="grid grid-cols-3 gap-2">
              {recommendations.map((n) => (
                <button
                  key={n.id}
                  data-testid={`nation-rec-${n.id}`}
                  onClick={() => toggle(n.id)}
                  className="flex flex-col items-center gap-2 p-3 rounded-xl border border-dashed border-red-300 dark:border-red-800 bg-red-50/50 dark:bg-red-950/20 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors"
                >
                  <img src={n.logo} alt={n.shortName} className="w-10 h-10 rounded-xl object-cover" />
                  <span className="text-[10px] font-semibold text-neutral-700 dark:text-neutral-300 text-center leading-tight">{n.shortName}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="space-y-2">
          {availableNations.map((n) => {
            const isSelected = selectedNations.includes(n.id);
            return (
              <button
                key={n.id}
                data-testid={`nation-card-${n.id}`}
                onClick={() => toggle(n.id)}
                className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${
                  isSelected
                    ? "bg-red-50 dark:bg-red-950/30 ring-2 ring-red-500"
                    : "bg-neutral-50 dark:bg-neutral-900 hover:bg-neutral-100 dark:hover:bg-neutral-800"
                }`}
              >
                <img src={n.logo} alt={n.name} className="w-11 h-11 rounded-xl object-cover flex-shrink-0" />
                <div className="flex-1 text-left min-w-0">
                  <p className="text-sm font-bold text-neutral-900 dark:text-white truncate">{n.name}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-[11px] text-neutral-500 dark:text-neutral-400">{n.league}</span>
                    <span className="text-[11px] text-neutral-400 dark:text-neutral-500">·</span>
                    <span className="text-[11px] text-neutral-500 dark:text-neutral-400">{n.fans} {isEn ? "fans" : "fans"}</span>
                  </div>
                </div>
                <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 transition-all ${
                  isSelected ? "bg-red-600" : "border-2 border-neutral-300 dark:border-neutral-600"
                }`}>
                  {isSelected && <i className="fa-solid fa-check text-white text-[10px]" />}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function StepProfiles({ selectedNations, followedProfiles, setFollowedProfiles }: {
  selectedNations: string[];
  followedProfiles: string[];
  setFollowedProfiles: (v: string[]) => void;
}) {
  const { language } = useLanguage();
  const isEn = language === "en";

  const recommended = useMemo(() => {
    const nationSet = new Set(selectedNations);
    return profiles.filter((p) => {
      const nationId = COMMUNITY_TO_NATION[p.community];
      return nationId && nationSet.has(nationId) && (p.badge === "Athlete" || p.badge === "MVP" || p.badge === "Top Fan");
    });
  }, [selectedNations]);

  const athletes = recommended.filter((p) => p.badge === "Athlete");
  const creators = recommended.filter((p) => p.badge !== "Athlete");

  function toggle(id: string) {
    setFollowedProfiles(
      followedProfiles.includes(id)
        ? followedProfiles.filter((p) => p !== id)
        : [...followedProfiles, id]
    );
  }

  function ProfileCard({ profile }: { profile: Profile }) {
    const isFollowed = followedProfiles.includes(profile.id);
    return (
      <div
        data-testid={`profile-card-${profile.id}`}
        className="flex items-center gap-3 p-3 rounded-xl bg-neutral-50 dark:bg-neutral-900"
      >
        <img src={profile.avatar} alt={profile.name} className="w-11 h-11 rounded-full object-cover flex-shrink-0" />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5">
            <p className="text-sm font-bold text-neutral-900 dark:text-white truncate">{profile.name}</p>
            {profile.verified && <i className="fa-solid fa-circle-check text-blue-500 text-[11px]" />}
            {profile.badge && (
              <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full ${
                profile.badge === "Athlete"
                  ? "bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400"
                  : "bg-violet-100 dark:bg-violet-900/30 text-violet-700 dark:text-violet-400"
              }`}>
                {profile.badge}
              </span>
            )}
          </div>
          <p className="text-[11px] text-neutral-500 dark:text-neutral-400 truncate">{profile.community} · {profile.followers} {isEn ? "followers" : "seguidores"}</p>
        </div>
        <button
          data-testid={`follow-btn-${profile.id}`}
          onClick={() => toggle(profile.id)}
          className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all flex-shrink-0 ${
            isFollowed
              ? "bg-neutral-200 dark:bg-neutral-700 text-neutral-700 dark:text-neutral-300"
              : "bg-red-600 text-white hover:bg-red-700"
          }`}
        >
          {isFollowed ? (isEn ? "Following" : "Siguiendo") : (isEn ? "Follow" : "Seguir")}
        </button>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col items-center px-5 overflow-y-auto">
      <div className="w-full max-w-md pt-2 pb-6">
        <h2 className="text-xl font-bold text-neutral-900 dark:text-white text-center mb-1">
          {isEn ? "People to follow" : "Personas a seguir"}
        </h2>
        <p className="text-sm text-neutral-500 dark:text-neutral-400 text-center mb-6">
          {isEn ? "Follow athletes and creators from your nations" : "Sigue a atletas y creadores de tus naciones"}
        </p>

        {recommended.length === 0 ? (
          <div className="text-center py-12">
            <i className="fa-solid fa-users text-3xl text-neutral-300 dark:text-neutral-600 mb-3" />
            <p className="text-sm text-neutral-500 dark:text-neutral-400">
              {isEn ? "Select nations first to see recommended profiles" : "Selecciona naciones primero para ver perfiles recomendados"}
            </p>
          </div>
        ) : (
          <>
            {athletes.length > 0 && (
              <div className="mb-6">
                <p className="text-xs font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider mb-3">
                  <i className="fa-solid fa-star mr-1.5" />
                  {isEn ? "Athletes" : "Atletas"} ({athletes.length})
                </p>
                <div className="space-y-2">
                  {athletes.map((p) => <ProfileCard key={p.id} profile={p} />)}
                </div>
              </div>
            )}

            {creators.length > 0 && (
              <div>
                <p className="text-xs font-bold text-violet-600 dark:text-violet-400 uppercase tracking-wider mb-3">
                  <i className="fa-solid fa-fire mr-1.5" />
                  {isEn ? "Top Creators" : "Creadores Destacados"} ({creators.length})
                </p>
                <div className="space-y-2">
                  {creators.map((p) => <ProfileCard key={p.id} profile={p} />)}
                </div>
              </div>
            )}

            <button
              data-testid="btn-follow-all"
              onClick={() => setFollowedProfiles(recommended.map((p) => p.id))}
              className="w-full mt-4 py-2.5 rounded-xl border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 text-xs font-bold hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors"
            >
              <i className="fa-solid fa-user-plus mr-1.5" />
              {isEn ? `Follow All (${recommended.length})` : `Seguir a todos (${recommended.length})`}
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export function Onboarding() {
  const [, navigate] = useLocation();
  const { language } = useLanguage();
  const isEn = language === "en";

  const params = new URLSearchParams(window.location.search);
  const startStep = parseInt(params.get("step") || "2", 10);
  const [step, setStep] = useState(Math.max(2, Math.min(5, startStep)));

  const [profileName, setProfileName] = useState("");
  const [profileUsername, setProfileUsername] = useState("");
  const [selectedLeagues, setSelectedLeagues] = useState<string[]>([]);
  const [selectedNations, setSelectedNations] = useState<string[]>([]);
  const [followedProfiles, setFollowedProfiles] = useState<string[]>([]);

  useEffect(() => {
    const url = new URL(window.location.href);
    url.searchParams.set("step", String(step));
    window.history.replaceState({}, "", url.toString());
  }, [step]);

  function canNext() {
    switch (step) {
      case 2: return profileName.trim().length > 0 && profileUsername.trim().length > 0;
      case 3: return selectedLeagues.length > 0;
      case 4: return selectedNations.length > 0;
      case 5: return true;
      default: return true;
    }
  }

  function handleNext() {
    if (step < 5) {
      setStep(step + 1);
    } else {
      navigate("/");
    }
  }

  function handleBack() {
    if (step > 2) setStep(step - 1);
  }

  return (
    <div className="min-h-screen bg-white dark:bg-neutral-950 flex flex-col">
      <header className="flex items-center justify-between px-5 py-3 border-b border-neutral-100 dark:border-neutral-800">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-red-600 flex items-center justify-center">
            <i className="fa-solid fa-fire text-white text-xs" />
          </div>
          <span className="text-base font-bold text-neutral-900 dark:text-white tracking-tight">FanBudi</span>
        </div>
        <LanguageToggle />
      </header>

      <ProgressStepper current={step} />

      {step === 2 && (
        <StepProfile
          name={profileName} setName={setProfileName}
          username={profileUsername} setUsername={setProfileUsername}
        />
      )}
      {step === 3 && (
        <StepLeagues selected={selectedLeagues} setSelected={setSelectedLeagues} />
      )}
      {step === 4 && (
        <StepNations
          selectedLeagues={selectedLeagues}
          selectedNations={selectedNations}
          setSelectedNations={setSelectedNations}
        />
      )}
      {step === 5 && (
        <StepProfiles
          selectedNations={selectedNations}
          followedProfiles={followedProfiles}
          setFollowedProfiles={setFollowedProfiles}
        />
      )}

      <div className="sticky bottom-0 bg-white dark:bg-neutral-950 border-t border-neutral-100 dark:border-neutral-800 px-5 py-4">
        <div className="flex gap-3 max-w-md mx-auto">
          {step > 2 && (
            <button
              data-testid="btn-onboarding-back"
              onClick={handleBack}
              className="flex-1 h-12 rounded-xl border border-neutral-200 dark:border-neutral-700 text-sm font-bold text-neutral-700 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors"
            >
              {isEn ? "Back" : "Atrás"}
            </button>
          )}
          <button
            data-testid="btn-onboarding-next"
            onClick={handleNext}
            disabled={!canNext()}
            className={`flex-1 h-12 rounded-xl text-sm font-bold text-white transition-all ${
              canNext()
                ? "bg-red-600 hover:bg-red-700 shadow-lg shadow-red-600/20"
                : "bg-neutral-300 dark:bg-neutral-700 cursor-not-allowed"
            }`}
          >
            {step === 5
              ? isEn ? "Let's Go!" : "¡Vamos!"
              : isEn ? "Next" : "Siguiente"}
          </button>
        </div>
      </div>
    </div>
  );
}
