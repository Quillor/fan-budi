import { useState } from "react";
import {
  Settings2Icon,
  BellIcon,
  Share2Icon,
  PencilIcon,
  UsersIcon,
  ShieldIcon,
  ChevronRightIcon,
  ChevronDownIcon,
  CheckIcon,
  LinkIcon,
  UserMinusIcon,
} from "lucide-react";
import { NationData } from "@/data/nations";
import { useToast } from "@/hooks/use-toast";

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

/* ─── Settings row ─── */
function SettingsRow({
  icon: Icon,
  label,
  description,
  open,
  onToggle,
  children,
  danger,
}: {
  icon: React.ElementType;
  label: string;
  description?: string;
  open: boolean;
  onToggle: () => void;
  children?: React.ReactNode;
  danger?: boolean;
}) {
  return (
    <div className="flex flex-col">
      <button
        type="button"
        onClick={onToggle}
        className="flex items-center gap-3 min-h-[44px] px-3 py-2 rounded-lg hover:bg-neutral-50 dark:hover:bg-neutral-900 transition-colors w-full text-left"
      >
        <div className="w-5 h-5 flex items-center justify-center flex-shrink-0">
          <Icon
            className={`w-[18px] h-[18px] ${danger ? "text-red-500" : "text-neutral-500 dark:text-neutral-400"}`}
            strokeWidth={1.5}
          />
        </div>
        <div className="flex-1 min-w-0">
          <p className={`text-[14px] font-medium leading-snug ${danger ? "text-red-500" : "text-neutral-900 dark:text-white"}`}>
            {label}
          </p>
          {description && (
            <p className="text-[11px] text-neutral-400 dark:text-neutral-500 mt-0.5">{description}</p>
          )}
        </div>
        {children &&
          (open ? (
            <ChevronDownIcon className="w-4 h-4 text-neutral-400 flex-shrink-0" />
          ) : (
            <ChevronRightIcon className="w-4 h-4 text-neutral-400 flex-shrink-0" />
          ))}
      </button>
      {open && children && (
        <div className="px-3 pb-3 pt-1">{children}</div>
      )}
    </div>
  );
}

/* ─── Toggle row inside a panel ─── */
function PanelToggleRow({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between py-2.5 border-b border-neutral-100 dark:border-neutral-800 last:border-0">
      <span className="text-[13px] text-neutral-700 dark:text-neutral-300">{label}</span>
      <Toggle checked={checked} onChange={onChange} />
    </div>
  );
}

/* ─── Section header ─── */
function SectionLabel({ label }: { label: string }) {
  return (
    <div className="bg-neutral-100 dark:bg-neutral-800 rounded-xl px-4 py-2 my-1">
      <p className="text-[12px] font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">{label}</p>
    </div>
  );
}

/* ─── Fake member list for "Manage Fans" ─── */
const MOCK_FANS = [
  { id: "1", name: "Isabella Davis",  avatar: "/figmaAssets/image-7.png",  role: "Moderator" },
  { id: "2", name: "Ryan Walker",     avatar: "/figmaAssets/image-3.png",  role: "Member" },
  { id: "3", name: "Samuel Parker",   avatar: "/figmaAssets/image-6.png",  role: "Member" },
  { id: "4", name: "Emma Roberts",    avatar: "/figmaAssets/image-5.png",  role: "Member" },
  { id: "5", name: "Alex Carter",     avatar: "/figmaAssets/image-33.png", role: "Member" },
];

const ROLES = ["Member", "Moderator", "Admin"];

/* ─── Main component ─── */
export function NationSettings({ nation }: { nation: NationData }) {
  const { toast } = useToast();
  const [open, setOpen] = useState<string | null>(null);
  const toggle = (key: string) => setOpen((prev) => (prev === key ? null : key));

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
  };

  const handleRoleChange = (fanId: string, role: string) => {
    setFans((prev) => prev.map((f) => (f.id === fanId ? { ...f, role } : f)));
    toast({ title: "Role updated", description: `Fan role changed to ${role}.` });
  };

  const handleRemoveFan = (fanId: string) => {
    setFans((prev) => prev.filter((f) => f.id !== fanId));
    toast({ title: "Fan removed", description: "The fan has been removed from this nation." });
  };

  return (
    <div className="flex flex-col w-full px-2 py-3 gap-0.5">

      {/* ── General section ── */}
      <SectionLabel label="General" />

      {/* Preferences */}
      <SettingsRow
        icon={Settings2Icon}
        label="Preferences"
        description="Feed, autoplay and visibility"
        open={open === "prefs"}
        onToggle={() => toggle("prefs")}
      >
        <div className="bg-neutral-50 dark:bg-neutral-900 rounded-xl p-3 flex flex-col">
          <PanelToggleRow
            label="Auto-play videos"
            checked={prefs.autoplay}
            onChange={(v) => setPrefs((p) => ({ ...p, autoplay: v }))}
          />
          <PanelToggleRow
            label="Show live scores on feed"
            checked={prefs.liveScores}
            onChange={(v) => setPrefs((p) => ({ ...p, liveScores: v }))}
          />
          <PanelToggleRow
            label="Language filter"
            checked={prefs.langFilter}
            onChange={(v) => setPrefs((p) => ({ ...p, langFilter: v }))}
          />
          <div className="pt-2.5 flex flex-col gap-2">
            <span className="text-[12px] font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
              Who can see your posts
            </span>
            <RadioGroup
              options={["Everyone", "Members Only", "Admins Only"]}
              value={prefs.visibility}
              onChange={(v) => setPrefs((p) => ({ ...p, visibility: v }))}
              primaryColor={nation.primaryColor}
            />
          </div>
        </div>
      </SettingsRow>

      {/* Manage notifications */}
      <SettingsRow
        icon={BellIcon}
        label="Manage notifications"
        description="Control what alerts you receive"
        open={open === "notifs"}
        onToggle={() => toggle("notifs")}
      >
        <div className="bg-neutral-50 dark:bg-neutral-900 rounded-xl p-3 flex flex-col">
          <PanelToggleRow label="Game alerts" checked={notifs.gameAlerts} onChange={(v) => setNotifs((n) => ({ ...n, gameAlerts: v }))} />
          <PanelToggleRow label="New posts in Nation" checked={notifs.newPosts} onChange={(v) => setNotifs((n) => ({ ...n, newPosts: v }))} />
          <PanelToggleRow label="Comments on my posts" checked={notifs.comments} onChange={(v) => setNotifs((n) => ({ ...n, comments: v }))} />
          <PanelToggleRow label="Mentions" checked={notifs.mentions} onChange={(v) => setNotifs((n) => ({ ...n, mentions: v }))} />
          <PanelToggleRow label="Nation announcements" checked={notifs.announcements} onChange={(v) => setNotifs((n) => ({ ...n, announcements: v }))} />
          <PanelToggleRow label="Weekly digest email" checked={notifs.digest} onChange={(v) => setNotifs((n) => ({ ...n, digest: v }))} />
        </div>
      </SettingsRow>

      {/* Invite fans — no expand, just action */}
      <button
        type="button"
        onClick={handleCopyLink}
        className="flex items-center gap-3 min-h-[44px] px-3 py-2 rounded-lg hover:bg-neutral-50 dark:hover:bg-neutral-900 transition-colors w-full text-left"
      >
        <div className="w-5 h-5 flex items-center justify-center flex-shrink-0">
          <Share2Icon className="w-[18px] h-[18px] text-neutral-500 dark:text-neutral-400" strokeWidth={1.5} />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-[14px] font-medium text-neutral-900 dark:text-white leading-snug">Invite fans</p>
          <p className="text-[11px] text-neutral-400 dark:text-neutral-500 mt-0.5">Copy invite link to clipboard</p>
        </div>
        <LinkIcon className="w-4 h-4 text-neutral-400 flex-shrink-0" />
      </button>

      {/* ── Admin section ── */}
      <SectionLabel label="Admin Settings" />

      {/* Edit Nation */}
      <SettingsRow
        icon={PencilIcon}
        label="Edit Nation"
        description="Name, description and colour"
        open={open === "edit"}
        onToggle={() => toggle("edit")}
      >
        <div className="bg-neutral-50 dark:bg-neutral-900 rounded-xl p-3 flex flex-col gap-3">
          {/* Name */}
          <div className="flex flex-col gap-1">
            <label className="text-[11px] font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
              Nation Name
            </label>
            <input
              type="text"
              value={editForm.name}
              onChange={(e) => setEditForm((f) => ({ ...f, name: e.target.value }))}
              className="w-full h-9 bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-lg px-3 text-[13px] text-neutral-900 dark:text-white focus:outline-none focus:border-neutral-400 dark:focus:border-neutral-500 transition-colors"
            />
          </div>

          {/* Description */}
          <div className="flex flex-col gap-1">
            <label className="text-[11px] font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
              Description
            </label>
            <textarea
              value={editForm.description}
              onChange={(e) => setEditForm((f) => ({ ...f, description: e.target.value }))}
              rows={3}
              className="w-full bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-lg px-3 py-2 text-[13px] text-neutral-900 dark:text-white focus:outline-none focus:border-neutral-400 dark:focus:border-neutral-500 transition-colors resize-none"
            />
          </div>

          {/* Primary colour */}
          <div className="flex flex-col gap-2">
            <label className="text-[11px] font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
              Primary Colour
            </label>
            <div className="flex flex-wrap gap-2">
              {COLOR_SWATCHES.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setEditForm((f) => ({ ...f, color: c }))}
                  className="w-7 h-7 rounded-full border-2 transition-all flex items-center justify-center"
                  style={{
                    backgroundColor: c,
                    borderColor: editForm.color === c ? "#fff" : "transparent",
                    boxShadow: editForm.color === c ? `0 0 0 2px ${c}` : "none",
                  }}
                >
                  {editForm.color === c && <CheckIcon className="w-3 h-3 text-white" strokeWidth={3} />}
                </button>
              ))}
            </div>
          </div>

          {/* Private toggle */}
          <div className="flex items-center justify-between py-2 border-t border-neutral-200 dark:border-neutral-700">
            <div>
              <p className="text-[13px] font-medium text-neutral-700 dark:text-neutral-300">Private Nation</p>
              <p className="text-[11px] text-neutral-400">New members require approval</p>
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
            className="w-full h-9 rounded-lg text-white text-[13px] font-semibold transition-opacity hover:opacity-90"
            style={{ backgroundColor: nation.primaryColor }}
          >
            Save Changes
          </button>
        </div>
      </SettingsRow>

      {/* Manage Fans */}
      <SettingsRow
        icon={UsersIcon}
        label="Manage Fans"
        description="Roles, moderators and removal"
        open={open === "fans"}
        onToggle={() => toggle("fans")}
      >
        <div className="bg-neutral-50 dark:bg-neutral-900 rounded-xl overflow-hidden">
          {fans.map((fan, i) => (
            <div
              key={fan.id}
              className={`flex items-center gap-3 px-3 py-2.5 ${i < fans.length - 1 ? "border-b border-neutral-100 dark:border-neutral-800" : ""}`}
            >
              <img
                src={fan.avatar}
                alt={fan.name}
                className="w-8 h-8 rounded-full object-cover flex-shrink-0"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = `https://i.pravatar.cc/150?u=${fan.id}`;
                }}
              />
              <span className="flex-1 text-[13px] font-medium text-neutral-900 dark:text-white truncate">
                {fan.name}
              </span>
              <select
                value={fan.role}
                onChange={(e) => handleRoleChange(fan.id, e.target.value)}
                className="text-[11px] font-semibold bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-lg px-2 py-1 text-neutral-600 dark:text-neutral-300 focus:outline-none cursor-pointer"
              >
                {ROLES.map((r) => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => handleRemoveFan(fan.id)}
                className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-red-50 dark:hover:bg-red-950/30 text-neutral-400 hover:text-red-500 transition-colors flex-shrink-0"
                aria-label={`Remove ${fan.name}`}
              >
                <UserMinusIcon className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
          {fans.length === 0 && (
            <div className="py-6 text-center text-[13px] text-neutral-400">No fans yet</div>
          )}
        </div>
      </SettingsRow>

      {/* Content Moderation */}
      <SettingsRow
        icon={ShieldIcon}
        label="Content Moderation"
        description="Auto-mod, approval and filters"
        open={open === "mod"}
        onToggle={() => toggle("mod")}
      >
        <div className="bg-neutral-50 dark:bg-neutral-900 rounded-xl p-3 flex flex-col">
          <PanelToggleRow label="Auto-moderate new posts" checked={moderation.autoMod} onChange={(v) => setModeration((m) => ({ ...m, autoMod: v }))} />
          <PanelToggleRow label="Require approval before publishing" checked={moderation.requireApproval} onChange={(v) => setModeration((m) => ({ ...m, requireApproval: v }))} />
          <PanelToggleRow label="Profanity filter" checked={moderation.profanityFilter} onChange={(v) => setModeration((m) => ({ ...m, profanityFilter: v }))} />
          <PanelToggleRow label="Block external links" checked={moderation.blockLinks} onChange={(v) => setModeration((m) => ({ ...m, blockLinks: v }))} />
        </div>
      </SettingsRow>

    </div>
  );
}
