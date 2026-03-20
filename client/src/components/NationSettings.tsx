import { useState } from "react";
import {
  Settings2Icon,
  BellIcon,
  Share2Icon,
  PencilIcon,
  UsersIcon,
  ShieldIcon,
  ChevronRightIcon,
  ChevronLeftIcon,
  CheckIcon,
  LinkIcon,
  UserMinusIcon,
} from "lucide-react";
import { NationData } from "@/data/nations";
import { useToast } from "@/hooks/use-toast";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

type View = "list" | "prefs" | "notifs" | "edit" | "fans" | "mod";

/* ─── Toggle switch ─── */
function Toggle({
  checked,
  onChange,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-5 w-9 flex-shrink-0 rounded-full transition-colors duration-200 focus:outline-none ${
        checked ? "bg-red-600" : "bg-neutral-200 dark:bg-neutral-700"
      }`}
    >
      <span
        className={`inline-block h-4 w-4 translate-y-0.5 rounded-full bg-white shadow transition-transform duration-200 ${
          checked ? "translate-x-4" : "translate-x-0.5"
        }`}
      />
    </button>
  );
}

/* ─── Radio group ─── */
function RadioGroup({
  options,
  value,
  onChange,
  primaryColor,
}: {
  options: string[];
  value: string;
  onChange: (v: string) => void;
  primaryColor: string;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => (
        <button
          key={opt}
          type="button"
          onClick={() => onChange(opt)}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[12px] font-semibold border transition-all ${
            value === opt
              ? "text-white border-transparent"
              : "border-neutral-200 dark:border-neutral-700 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-800"
          }`}
          style={value === opt ? { backgroundColor: primaryColor, borderColor: primaryColor } : {}}
        >
          {value === opt && <CheckIcon className="w-3 h-3" />}
          {opt}
        </button>
      ))}
    </div>
  );
}

/* ─── Toggle row inside a panel ─── */
function PanelToggleRow({
  label,
  description,
  checked,
  onChange,
}: {
  label: string;
  description?: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between py-3.5 border-b border-neutral-100 dark:border-neutral-800 last:border-0 gap-4">
      <div className="flex flex-col gap-0.5 min-w-0">
        <span className="text-[14px] font-medium text-neutral-900 dark:text-white leading-snug">{label}</span>
        {description && (
          <span className="text-[12px] text-neutral-400 dark:text-neutral-500 leading-tight">{description}</span>
        )}
      </div>
      <Toggle checked={checked} onChange={onChange} />
    </div>
  );
}

/* ─── Section header ─── */
function SectionLabel({ label }: { label: string }) {
  return (
    <div className="px-4 pt-5 pb-1.5">
      <p className="text-[11px] font-semibold text-neutral-400 dark:text-neutral-500 uppercase tracking-wider">{label}</p>
    </div>
  );
}

/* ─── Nav row (list view item) ─── */
function NavRow({
  icon: Icon,
  label,
  description,
  onClick,
  danger,
  rightEl,
}: {
  icon: React.ElementType;
  label: string;
  description?: string;
  onClick: () => void;
  danger?: boolean;
  rightEl?: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex items-center gap-3 w-full px-4 min-h-[56px] py-3 hover:bg-neutral-50 dark:hover:bg-neutral-900 transition-colors text-left border-b border-neutral-100 dark:border-neutral-800 last:border-0"
    >
      <div className="w-8 h-8 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center flex-shrink-0">
        <Icon
          className={`w-4 h-4 ${danger ? "text-red-500" : "text-neutral-500 dark:text-neutral-400"}`}
          strokeWidth={1.5}
        />
      </div>
      <div className="flex-1 min-w-0">
        <p className={`text-[14px] font-medium leading-snug ${danger ? "text-red-500" : "text-neutral-900 dark:text-white"}`}>
          {label}
        </p>
        {description && (
          <p className="text-[12px] text-neutral-400 dark:text-neutral-500 mt-0.5 leading-tight">{description}</p>
        )}
      </div>
      {rightEl ?? <ChevronRightIcon className="w-4 h-4 text-neutral-300 dark:text-neutral-600 flex-shrink-0" />}
    </button>
  );
}

/* ─── Sub-page wrapper ─── */
function SubPage({
  title,
  onBack,
  children,
}: {
  title: string;
  onBack: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center gap-2 px-3 py-3 border-b border-neutral-100 dark:border-neutral-800 bg-white dark:bg-neutral-950 flex-shrink-0">
        <button
          type="button"
          onClick={onBack}
          data-testid="button-settings-back"
          className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors flex-shrink-0"
          aria-label="Back"
        >
          <ChevronLeftIcon className="w-5 h-5 text-neutral-700 dark:text-neutral-300" />
        </button>
        <h2 className="text-[15px] font-semibold text-neutral-900 dark:text-white">{title}</h2>
      </div>
      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {children}
      </div>
    </div>
  );
}

/* ─── Fake member list for "Manage Fans" ─── */
const MOCK_FANS = [
  { id: "1", name: "Sofia Rodriguez",  avatar: "/figmaAssets/fan-sofia-rodriguez.png",  role: "Moderator" },
  { id: "2", name: "Darnell Williams", avatar: "/figmaAssets/fan-darnell-williams.png",  role: "Member" },
  { id: "3", name: "Kevin O'Brien",   avatar: "/figmaAssets/fan-kevin-obrien.png",  role: "Member" },
  { id: "4", name: "Marcus Thompson", avatar: "/figmaAssets/fan-marcus-thompson.png",  role: "Member" },
  { id: "5", name: "Brandon Hayes",   avatar: "/figmaAssets/fan-brandon-hayes.png", role: "Member" },
];

const ROLES = ["Member", "Moderator", "Admin"];

/* ─── Main component ─── */
export function NationSettings({ nation }: { nation: NationData }) {
  const { toast } = useToast();
  const [view, setView] = useState<View>("list");

  /* Preferences state */
  const [prefs, setPrefs] = useState({
    autoplay: true,
    liveScores: true,
    langFilter: false,
    visibility: "Everyone",
  });

  /* Notifications state */
  const [notifs, setNotifs] = useState({
    gameAlerts: true,
    newPosts: true,
    comments: true,
    mentions: true,
    announcements: true,
    digest: false,
  });

  /* Edit Nation state */
  const [editForm, setEditForm] = useState({
    name: nation.name,
    description: nation.description,
    color: nation.primaryColor,
    isPrivate: false,
  });

  /* Moderation state */
  const [moderation, setModeration] = useState({
    autoMod: false,
    requireApproval: false,
    profanityFilter: true,
    blockLinks: false,
  });

  /* Fans state */
  const [fans, setFans] = useState(MOCK_FANS);

  const COLOR_SWATCHES = [
    "#CE1126", "#CC0000", "#003087", "#F66733",
    "#CF4420", "#4B9CD3", "#1D428A", "#552583", "#C8102E",
    "#107C41", "#FF6900", "#7C3AED", "#0EA5E9",
  ];

  const handleCopyLink = () => {
    const link = `https://fanbudi.app/nation/${nation.id}`;
    navigator.clipboard.writeText(link).catch(() => {});
    toast({ title: "Link copied!", description: link });
  };

  const handleSaveNation = () => {
    toast({ title: "Nation updated", description: "Your changes have been saved." });
    setView("list");
  };

  const handleRoleChange = (fanId: string, role: string) => {
    setFans((prev) => prev.map((f) => (f.id === fanId ? { ...f, role } : f)));
    toast({ title: "Role updated", description: `Fan role changed to ${role}.` });
  };

  const handleRemoveFan = (fanId: string) => {
    setFans((prev) => prev.filter((f) => f.id !== fanId));
    toast({ title: "Fan removed", description: "The fan has been removed from this nation." });
  };

  /* ── List view ── */
  if (view === "list") {
    return (
      <div className="flex flex-col w-full">
        <SectionLabel label="General" />
        <div className="border-t border-neutral-100 dark:border-neutral-800">
          <NavRow
            icon={Settings2Icon}
            label="Preferences"
            description="Feed, autoplay and visibility"
            onClick={() => setView("prefs")}
          />
          <NavRow
            icon={BellIcon}
            label="Manage Notifications"
            description="Control what alerts you receive"
            onClick={() => setView("notifs")}
          />
          <NavRow
            icon={Share2Icon}
            label="Invite Fans"
            description="Copy invite link to clipboard"
            onClick={handleCopyLink}
            rightEl={<LinkIcon className="w-4 h-4 text-neutral-300 dark:text-neutral-600 flex-shrink-0" />}
          />
        </div>

        <SectionLabel label="Admin Settings" />
        <div className="border-t border-neutral-100 dark:border-neutral-800">
          <NavRow
            icon={PencilIcon}
            label="Edit Nation"
            description="Name, description and colour"
            onClick={() => setView("edit")}
          />
          <NavRow
            icon={UsersIcon}
            label="Manage Fans"
            description="Roles, moderators and removal"
            onClick={() => setView("fans")}
          />
          <NavRow
            icon={ShieldIcon}
            label="Content Moderation"
            description="Auto-mod, approval and filters"
            onClick={() => setView("mod")}
          />
        </div>
      </div>
    );
  }

  /* ── Preferences page ── */
  if (view === "prefs") {
    return (
      <SubPage title="Preferences" onBack={() => setView("list")}>
        <div className="px-4 py-2">
          <PanelToggleRow
            label="Auto-play videos"
            description="Videos start playing automatically in your feed"
            checked={prefs.autoplay}
            onChange={(v) => setPrefs((p) => ({ ...p, autoplay: v }))}
          />
          <PanelToggleRow
            label="Show live scores on feed"
            description="Display real-time game scores in your Nation feed"
            checked={prefs.liveScores}
            onChange={(v) => setPrefs((p) => ({ ...p, liveScores: v }))}
          />
          <PanelToggleRow
            label="Language filter"
            description="Filter posts by your preferred language"
            checked={prefs.langFilter}
            onChange={(v) => setPrefs((p) => ({ ...p, langFilter: v }))}
          />
          <div className="pt-5 pb-3 flex flex-col gap-3">
            <div>
              <p className="text-[14px] font-semibold text-neutral-900 dark:text-white">Who can see your posts</p>
              <p className="text-[12px] text-neutral-400 dark:text-neutral-500 mt-0.5">Choose who can view posts you make in this Nation</p>
            </div>
            <RadioGroup
              options={["Everyone", "Members Only", "Admins Only"]}
              value={prefs.visibility}
              onChange={(v) => setPrefs((p) => ({ ...p, visibility: v }))}
              primaryColor={nation.primaryColor}
            />
          </div>
        </div>
      </SubPage>
    );
  }

  /* ── Notifications page ── */
  if (view === "notifs") {
    return (
      <SubPage title="Manage Notifications" onBack={() => setView("list")}>
        <div className="px-4 py-2">
          <PanelToggleRow label="Game alerts" description="Get notified when a game starts or scores" checked={notifs.gameAlerts} onChange={(v) => setNotifs((n) => ({ ...n, gameAlerts: v }))} />
          <PanelToggleRow label="New posts in Nation" description="Be alerted when new content is posted" checked={notifs.newPosts} onChange={(v) => setNotifs((n) => ({ ...n, newPosts: v }))} />
          <PanelToggleRow label="Comments on my posts" description="Receive notifications for replies" checked={notifs.comments} onChange={(v) => setNotifs((n) => ({ ...n, comments: v }))} />
          <PanelToggleRow label="Mentions" description="Get notified when someone tags you" checked={notifs.mentions} onChange={(v) => setNotifs((n) => ({ ...n, mentions: v }))} />
          <PanelToggleRow label="Nation announcements" description="Important updates from Nation admins" checked={notifs.announcements} onChange={(v) => setNotifs((n) => ({ ...n, announcements: v }))} />
          <PanelToggleRow label="Weekly digest email" description="A weekly summary sent to your email" checked={notifs.digest} onChange={(v) => setNotifs((n) => ({ ...n, digest: v }))} />
        </div>
      </SubPage>
    );
  }

  /* ── Edit Nation page ── */
  if (view === "edit") {
    return (
      <SubPage title="Edit Nation" onBack={() => setView("list")}>
        <div className="px-4 py-4 flex flex-col gap-5">
          {/* Name */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[11px] font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
              Nation Name
            </label>
            <input
              type="text"
              value={editForm.name}
              onChange={(e) => setEditForm((f) => ({ ...f, name: e.target.value }))}
              className="w-full h-10 bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-xl px-3 text-[14px] text-neutral-900 dark:text-white focus:outline-none focus:border-neutral-400 dark:focus:border-neutral-500 transition-colors"
            />
          </div>

          {/* Description */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[11px] font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
              Description
            </label>
            <textarea
              value={editForm.description}
              onChange={(e) => setEditForm((f) => ({ ...f, description: e.target.value }))}
              rows={4}
              className="w-full bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-xl px-3 py-2.5 text-[14px] text-neutral-900 dark:text-white focus:outline-none focus:border-neutral-400 dark:focus:border-neutral-500 transition-colors resize-none"
            />
          </div>

          {/* Primary colour */}
          <div className="flex flex-col gap-2.5">
            <label className="text-[11px] font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
              Primary Colour
            </label>
            <div className="flex flex-wrap gap-2.5">
              {COLOR_SWATCHES.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setEditForm((f) => ({ ...f, color: c }))}
                  className="w-8 h-8 rounded-full border-2 transition-all flex items-center justify-center"
                  style={{
                    backgroundColor: c,
                    borderColor: editForm.color === c ? "#fff" : "transparent",
                    boxShadow: editForm.color === c ? `0 0 0 2px ${c}` : "none",
                  }}
                >
                  {editForm.color === c && <CheckIcon className="w-3.5 h-3.5 text-white" strokeWidth={3} />}
                </button>
              ))}
            </div>
          </div>

          {/* Private toggle */}
          <div className="flex items-center justify-between py-3 border-t border-b border-neutral-100 dark:border-neutral-800">
            <div>
              <p className="text-[14px] font-medium text-neutral-900 dark:text-white">Private Nation</p>
              <p className="text-[12px] text-neutral-400 dark:text-neutral-500 mt-0.5">New members require approval</p>
            </div>
            <Toggle
              checked={editForm.isPrivate}
              onChange={(v) => setEditForm((f) => ({ ...f, isPrivate: v }))}
            />
          </div>

          {/* Save */}
          <button
            type="button"
            onClick={handleSaveNation}
            className="w-full h-11 rounded-xl text-white text-[14px] font-semibold transition-opacity hover:opacity-90 active:opacity-80"
            style={{ backgroundColor: nation.primaryColor }}
          >
            Save Changes
          </button>
        </div>
      </SubPage>
    );
  }

  /* ── Manage Fans page ── */
  if (view === "fans") {
    return (
      <SubPage title="Manage Fans" onBack={() => setView("list")}>
        <div className="flex flex-col divide-y divide-neutral-100 dark:divide-neutral-800">
          {fans.map((fan) => (
            <div key={fan.id} className="flex items-center gap-3 px-4 py-3">
              <img
                src={fan.avatar}
                alt={fan.name}
                className="w-10 h-10 rounded-full object-cover flex-shrink-0"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = `https://i.pravatar.cc/150?u=${fan.id}`;
                }}
              />
              <span className="flex-1 text-[14px] font-medium text-neutral-900 dark:text-white truncate">
                {fan.name}
              </span>
              <Select value={fan.role} onValueChange={(v) => handleRoleChange(fan.id, v)}>
                <SelectTrigger className="h-8 w-[110px] text-[12px] font-semibold border-neutral-200 dark:border-neutral-700 rounded-lg px-2 text-neutral-600 dark:text-neutral-300">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {ROLES.map((r) => (
                    <SelectItem key={r} value={r}>{r}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <button
                type="button"
                onClick={() => handleRemoveFan(fan.id)}
                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-red-50 dark:hover:bg-red-950/30 text-neutral-400 hover:text-red-500 transition-colors flex-shrink-0"
                aria-label={`Remove ${fan.name}`}
              >
                <UserMinusIcon className="w-4 h-4" />
              </button>
            </div>
          ))}
          {fans.length === 0 && (
            <div className="py-12 text-center text-[14px] text-neutral-400">No fans yet</div>
          )}
        </div>
      </SubPage>
    );
  }

  /* ── Content Moderation page ── */
  if (view === "mod") {
    return (
      <SubPage title="Content Moderation" onBack={() => setView("list")}>
        <div className="px-4 py-2">
          <PanelToggleRow
            label="Auto-moderate new posts"
            description="AI reviews posts before they appear in the feed"
            checked={moderation.autoMod}
            onChange={(v) => setModeration((m) => ({ ...m, autoMod: v }))}
          />
          <PanelToggleRow
            label="Require approval before publishing"
            description="Admin must approve each post manually"
            checked={moderation.requireApproval}
            onChange={(v) => setModeration((m) => ({ ...m, requireApproval: v }))}
          />
          <PanelToggleRow
            label="Profanity filter"
            description="Automatically hide posts containing profanity"
            checked={moderation.profanityFilter}
            onChange={(v) => setModeration((m) => ({ ...m, profanityFilter: v }))}
          />
          <PanelToggleRow
            label="Block external links"
            description="Prevent fans from posting links to other sites"
            checked={moderation.blockLinks}
            onChange={(v) => setModeration((m) => ({ ...m, blockLinks: v }))}
          />
        </div>
      </SubPage>
    );
  }

  return null;
}
