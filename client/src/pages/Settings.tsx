import { useState } from "react";
import { useLocation } from "wouter";
import { DesktopNav } from "@/components/DesktopNav";
import { MobileNavigationSection } from "@/pages/sections/MobileNavigationSection";

/* ── Toggle switch component ── */
function Toggle({ checked, onChange }: { checked: boolean; onChange: () => void }) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      onClick={onChange}
      className={`relative inline-flex h-[22px] w-[38px] items-center rounded-full transition-colors focus:outline-none flex-shrink-0 ${
        checked ? "bg-red-600" : "bg-neutral-300"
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

/* ── Settings items + state ── */
interface SettingsState {
  pushNotifications: boolean;
  emailNotifications: boolean;
  gameAlerts: boolean;
  darkMode: boolean;
  privateAccount: boolean;
  twoFactor: boolean;
}

/* ── Detail panel content for each nav item ── */
function DetailPanel({
  activeKey,
  state,
  setState,
}: {
  activeKey: string | null;
  state: SettingsState;
  setState: (s: Partial<SettingsState>) => void;
}) {
  if (!activeKey) {
    return (
      <div className="flex flex-col items-center justify-center h-full gap-3 text-neutral-300">
        <i className="fa-solid fa-gear text-[40px]" />
        <p className="text-[14px] font-medium text-neutral-400">Select a setting to configure</p>
      </div>
    );
  }

  const panels: Record<string, JSX.Element> = {
    "edit-profile": (
      <div className="flex flex-col gap-6 p-6 max-w-[560px] mx-auto w-full">
        <h2 className="text-[18px] font-bold text-neutral-950">Edit Profile</h2>
        <div className="flex flex-col items-center gap-3">
          <div className="relative">
            <img src="/figmaAssets/image.png" alt="avatar" className="w-20 h-20 rounded-full object-cover" />
            <button className="absolute bottom-0 right-0 w-7 h-7 bg-red-600 rounded-full flex items-center justify-center">
              <i className="fa-solid fa-camera text-white text-[10px]" />
            </button>
          </div>
          <button className="text-[13px] text-red-600 font-medium">Change Photo</button>
        </div>
        {[
          { label: "Display Name", placeholder: "Your name", value: "Fan Budi User" },
          { label: "Username", placeholder: "@username", value: "@fanbudi_user" },
          { label: "Bio", placeholder: "Tell the world about yourself..." },
        ].map(({ label, placeholder, value }) => (
          <div key={label} className="flex flex-col gap-1.5">
            <label className="text-[12px] font-semibold text-neutral-600 uppercase tracking-wider">{label}</label>
            <input
              type="text"
              defaultValue={value}
              placeholder={placeholder}
              className="w-full border border-neutral-200 rounded-xl px-3 py-2.5 text-[14px] text-neutral-900 focus:outline-none focus:border-red-400 transition-colors"
            />
          </div>
        ))}
        <button className="w-full h-10 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-full text-[14px] transition-colors">
          Save Changes
        </button>
      </div>
    ),

    "email-password": (
      <div className="flex flex-col gap-6 p-6 max-w-[560px] mx-auto w-full">
        <h2 className="text-[18px] font-bold text-neutral-950">Email & Password</h2>
        {[
          { label: "Email Address", type: "email", placeholder: "your@email.com" },
          { label: "Current Password", type: "password", placeholder: "••••••••" },
          { label: "New Password", type: "password", placeholder: "••••••••" },
          { label: "Confirm New Password", type: "password", placeholder: "••••••••" },
        ].map(({ label, type, placeholder }) => (
          <div key={label} className="flex flex-col gap-1.5">
            <label className="text-[12px] font-semibold text-neutral-600 uppercase tracking-wider">{label}</label>
            <input
              type={type}
              placeholder={placeholder}
              className="w-full border border-neutral-200 rounded-xl px-3 py-2.5 text-[14px] focus:outline-none focus:border-red-400 transition-colors"
            />
          </div>
        ))}
        <button className="w-full h-10 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-full text-[14px] transition-colors">
          Update
        </button>
      </div>
    ),

    "linked-accounts": (
      <div className="flex flex-col gap-4 p-6 max-w-[560px] mx-auto w-full">
        <h2 className="text-[18px] font-bold text-neutral-950">Linked Accounts</h2>
        {[
          { icon: "fa-brands fa-google", label: "Google", connected: true, color: "text-red-500" },
          { icon: "fa-brands fa-apple", label: "Apple", connected: false, color: "text-neutral-900" },
          { icon: "fa-brands fa-x-twitter", label: "X (Twitter)", connected: true, color: "text-neutral-900" },
          { icon: "fa-brands fa-instagram", label: "Instagram", connected: false, color: "text-pink-600" },
        ].map(({ icon, label, connected, color }) => (
          <div key={label} className="flex items-center justify-between p-4 border border-neutral-200 rounded-xl">
            <div className="flex items-center gap-3">
              <i className={`${icon} text-[20px] ${color}`} />
              <span className="text-[14px] font-medium text-neutral-900">{label}</span>
            </div>
            <button className={`text-[13px] font-semibold px-4 py-1.5 rounded-full transition-colors ${
              connected
                ? "border border-neutral-200 text-neutral-600 hover:bg-red-50 hover:text-red-600 hover:border-red-300"
                : "bg-red-600 text-white hover:bg-red-700"
            }`}>
              {connected ? "Disconnect" : "Connect"}
            </button>
          </div>
        ))}
      </div>
    ),

    "nation-memberships": (
      <div className="flex flex-col gap-4 p-6 max-w-[560px] mx-auto w-full">
        <h2 className="text-[18px] font-bold text-neutral-950">Nation Memberships</h2>
        {[
          { name: "Caniacs Nation", league: "NHL", members: "8.2K", joined: true },
          { name: "Wolfpack Football Nation", league: "ACC", members: "3.4K", joined: true },
          { name: "Duke Basketball Nation", league: "ACC", members: "12.1K", joined: true },
        ].map(({ name, league, members, joined }) => (
          <div key={name} className="flex items-center justify-between p-4 border border-neutral-200 rounded-xl">
            <div className="flex flex-col gap-0.5">
              <span className="text-[14px] font-semibold text-neutral-900">{name}</span>
              <span className="text-[12px] text-neutral-400">{league} · {members} members</span>
            </div>
            <button className="text-[13px] font-medium border border-neutral-200 text-neutral-600 px-4 py-1.5 rounded-full hover:bg-red-50 hover:text-red-600 hover:border-red-300 transition-colors">
              Leave
            </button>
          </div>
        ))}
      </div>
    ),

    "notifications-settings": (
      <div className="flex flex-col gap-2 p-6 max-w-[560px] mx-auto w-full">
        <h2 className="text-[18px] font-bold text-neutral-950 mb-4">Notifications</h2>
        {[
          { key: "pushNotifications" as keyof SettingsState, label: "Push Notifications", desc: "Receive push notifications on your device" },
          { key: "emailNotifications" as keyof SettingsState, label: "Email Notifications", desc: "Get notified by email for important activity" },
          { key: "gameAlerts" as keyof SettingsState, label: "Game Alerts", desc: "Notifications before games from your nations start" },
        ].map(({ key, label, desc }) => (
          <div key={key} className="flex items-center justify-between p-4 border border-neutral-100 rounded-xl bg-neutral-50">
            <div className="flex flex-col gap-0.5">
              <span className="text-[14px] font-semibold text-neutral-900">{label}</span>
              <span className="text-[12px] text-neutral-400">{desc}</span>
            </div>
            <Toggle checked={state[key] as boolean} onChange={() => setState({ [key]: !state[key] })} />
          </div>
        ))}
      </div>
    ),

    "appearance": (
      <div className="flex flex-col gap-4 p-6 max-w-[560px] mx-auto w-full">
        <h2 className="text-[18px] font-bold text-neutral-950">Appearance</h2>
        <div className="flex items-center justify-between p-4 border border-neutral-100 rounded-xl bg-neutral-50">
          <div className="flex flex-col gap-0.5">
            <span className="text-[14px] font-semibold text-neutral-900">Dark Mode</span>
            <span className="text-[12px] text-neutral-400">Switch to dark theme (coming soon)</span>
          </div>
          <Toggle checked={state.darkMode} onChange={() => setState({ darkMode: !state.darkMode })} />
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-[12px] font-semibold text-neutral-600 uppercase tracking-wider">Language</label>
          <select className="w-full border border-neutral-200 rounded-xl px-3 py-2.5 text-[14px] focus:outline-none focus:border-red-400">
            <option>English (US)</option>
            <option>Spanish</option>
            <option>French</option>
            <option>German</option>
          </select>
        </div>
      </div>
    ),

    "privacy": (
      <div className="flex flex-col gap-4 p-6 max-w-[560px] mx-auto w-full">
        <h2 className="text-[18px] font-bold text-neutral-950">Privacy & Security</h2>
        {[
          { key: "privateAccount" as keyof SettingsState, label: "Private Account", desc: "Only approved followers can see your posts" },
          { key: "twoFactor" as keyof SettingsState, label: "Two-Factor Authentication", desc: "Add an extra layer of security to your account" },
        ].map(({ key, label, desc }) => (
          <div key={key} className="flex items-center justify-between p-4 border border-neutral-100 rounded-xl bg-neutral-50">
            <div className="flex flex-col gap-0.5">
              <span className="text-[14px] font-semibold text-neutral-900">{label}</span>
              <span className="text-[12px] text-neutral-400">{desc}</span>
            </div>
            <Toggle checked={state[key] as boolean} onChange={() => setState({ [key]: !state[key] })} />
          </div>
        ))}
        <div className="flex flex-col gap-3 mt-2">
          <button className="flex items-center justify-between p-4 border border-neutral-200 rounded-xl hover:bg-neutral-50 transition-colors">
            <span className="text-[14px] font-medium text-neutral-900">Blocked Users</span>
            <i className="fa-solid fa-chevron-right text-[12px] text-neutral-400" />
          </button>
          <button className="flex items-center justify-between p-4 border border-neutral-200 rounded-xl hover:bg-neutral-50 transition-colors">
            <span className="text-[14px] font-medium text-neutral-900">Data & Privacy</span>
            <i className="fa-solid fa-chevron-right text-[12px] text-neutral-400" />
          </button>
        </div>
      </div>
    ),

    "help": (
      <div className="flex flex-col gap-4 p-6 max-w-[560px] mx-auto w-full">
        <h2 className="text-[18px] font-bold text-neutral-950">Help & Support</h2>
        {[
          { icon: "fa-solid fa-bug", label: "Report a Problem", desc: "Tell us about a bug or issue" },
          { icon: "fa-solid fa-headset", label: "Contact Support", desc: "Get help from our team" },
          { icon: "fa-solid fa-circle-info", label: "About Fan Budi", desc: "Version 2.4.1 · Terms & Privacy" },
        ].map(({ icon, label, desc }) => (
          <button key={label} className="flex items-center gap-4 p-4 border border-neutral-200 rounded-xl hover:bg-neutral-50 transition-colors text-left">
            <div className="w-10 h-10 rounded-full bg-neutral-100 flex items-center justify-center flex-shrink-0">
              <i className={`${icon} text-[16px] text-neutral-600`} />
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-[14px] font-semibold text-neutral-900">{label}</span>
              <span className="text-[12px] text-neutral-400">{desc}</span>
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
      className={`w-full flex items-center justify-between px-4 py-3 border-b border-neutral-100 transition-colors cursor-pointer select-none ${
        active ? "bg-red-50" : "hover:bg-neutral-50"
      }`}
    >
      <div className="flex items-center gap-3">
        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${danger ? "bg-red-100" : "bg-neutral-100"}`}>
          <i className={`${icon} text-[13px] ${danger ? "text-red-600" : active ? "text-red-600" : "text-neutral-600"}`} />
        </div>
        <div className="flex flex-col gap-0.5">
          <span className={`text-[14px] font-medium ${danger ? "text-red-600" : active ? "text-red-600 font-semibold" : "text-neutral-900"}`}>
            {label}
          </span>
          {sublabel && <span className="text-[11px] text-neutral-400">{sublabel}</span>}
        </div>
      </div>
      {toggle ? (
        <div onClick={(e) => { e.stopPropagation(); toggle.onChange(); }}>
          <Toggle checked={toggle.checked} onChange={toggle.onChange} />
        </div>
      ) : (
        <i className={`fa-solid fa-chevron-right text-[11px] ${active ? "text-red-400" : "text-neutral-300"}`} />
      )}
    </div>
  );
}

/* ── Profile card at top of settings ── */
function SettingsProfileCard({ onViewProfile }: { onViewProfile: () => void }) {
  const [showDropdown, setShowDropdown] = useState(false);

  const profiles = [
    { id: "fanbudi-media", name: "Fan Budi Media", username: "@fanbudi", avatar: null, active: true },
    { id: "lebron", name: "LeBron James", username: "@kingjames", avatar: "https://cdn.nba.com/headshots/nba/latest/1040x760/2544.png", active: false },
  ];

  return (
    <div className="relative flex items-center justify-between px-4 py-4 border-b border-neutral-100 bg-neutral-50">
      <div className="flex items-center gap-3 min-w-0">
        <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0 overflow-hidden border-2 border-red-200">
          <i className="fa-solid fa-circle-user text-[28px] text-red-400" />
        </div>
        <div className="flex flex-col gap-0.5 min-w-0">
          <span className="text-[15px] font-bold text-neutral-950 truncate">Fan Budi Media</span>
          <span className="text-[12px] text-neutral-500">@fanbudi</span>
        </div>
      </div>
      <div className="flex items-center gap-2 flex-shrink-0">
        <button
          onClick={onViewProfile}
          className="text-[12px] font-semibold text-red-600 border border-red-200 px-3 py-1.5 rounded-full hover:bg-red-50 transition-colors"
        >
          View Profile
        </button>
        <button
          onClick={() => setShowDropdown((v) => !v)}
          className="w-8 h-8 rounded-full bg-neutral-200 hover:bg-neutral-300 flex items-center justify-center transition-colors"
          aria-label="Switch profile"
        >
          <i className="fa-solid fa-chevron-down text-[10px] text-neutral-600" />
        </button>
      </div>
      {showDropdown && (
        <div className="absolute right-4 top-full mt-1 w-[220px] bg-white rounded-2xl shadow-xl border border-neutral-200 z-50 overflow-hidden">
          <div className="px-3 py-2 border-b border-neutral-100">
            <span className="text-[11px] font-semibold text-neutral-400 uppercase tracking-wider">Switch Profile</span>
          </div>
          {profiles.map((p) => (
            <button
              key={p.id}
              onClick={() => setShowDropdown(false)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 hover:bg-neutral-50 transition-colors text-left ${p.active ? "bg-red-50/40" : ""}`}
            >
              <div className="w-8 h-8 rounded-full bg-neutral-100 flex items-center justify-center overflow-hidden flex-shrink-0">
                {p.avatar ? (
                  <img src={p.avatar} alt={p.name} className="w-full h-full object-cover" />
                ) : (
                  <i className="fa-solid fa-circle-user text-[20px] text-neutral-400" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[13px] font-semibold text-neutral-900 truncate">{p.name}</p>
                <p className="text-[11px] text-neutral-400">{p.username}</p>
              </div>
              {p.active && <i className="fa-solid fa-circle-check text-[12px] text-red-600 flex-shrink-0" />}
            </button>
          ))}
          <div className="border-t border-neutral-100 px-3 py-2.5">
            <button className="w-full flex items-center gap-2 text-[13px] text-red-600 font-semibold hover:text-red-700 transition-colors">
              <i className="fa-solid fa-plus text-[11px]" />
              Add account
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
  return (
    <div className="flex flex-col overflow-y-auto">
      {/* Profile card */}
      <SettingsProfileCard onViewProfile={onViewProfile} />

      {/* Account */}
      <div className="px-4 pt-4 pb-1">
        <span className="text-[11px] font-semibold text-neutral-400 uppercase tracking-widest">Account</span>
      </div>
      <SettingsNavItem icon="fa-solid fa-user-pen" label="Edit Profile" active={activeKey === "edit-profile"} onClick={() => onSelect("edit-profile")} />
      <SettingsNavItem icon="fa-solid fa-lock" label="Email & Password" active={activeKey === "email-password"} onClick={() => onSelect("email-password")} />
      <SettingsNavItem icon="fa-solid fa-link" label="Linked Accounts" active={activeKey === "linked-accounts"} onClick={() => onSelect("linked-accounts")} />
      <SettingsNavItem icon="fa-solid fa-flag" label="Nation Memberships" active={activeKey === "nation-memberships"} onClick={() => onSelect("nation-memberships")} />

      {/* Notifications */}
      <div className="px-4 pt-4 pb-1">
        <span className="text-[11px] font-semibold text-neutral-400 uppercase tracking-widest">Notifications</span>
      </div>
      <SettingsNavItem icon="fa-solid fa-bell" label="Push Notifications" active={false} onClick={() => onSelect("notifications-settings")}
        toggle={{ checked: state.pushNotifications, onChange: () => setState({ pushNotifications: !state.pushNotifications }) }} />
      <SettingsNavItem icon="fa-solid fa-envelope" label="Email Notifications" active={false} onClick={() => onSelect("notifications-settings")}
        toggle={{ checked: state.emailNotifications, onChange: () => setState({ emailNotifications: !state.emailNotifications }) }} />
      <SettingsNavItem icon="fa-solid fa-trophy" label="Game Alerts" active={false} onClick={() => onSelect("notifications-settings")}
        toggle={{ checked: state.gameAlerts, onChange: () => setState({ gameAlerts: !state.gameAlerts }) }} />

      {/* Appearance */}
      <div className="px-4 pt-4 pb-1">
        <span className="text-[11px] font-semibold text-neutral-400 uppercase tracking-widest">Appearance</span>
      </div>
      <SettingsNavItem icon="fa-solid fa-moon" label="Dark Mode" active={false} onClick={() => onSelect("appearance")}
        toggle={{ checked: state.darkMode, onChange: () => setState({ darkMode: !state.darkMode }) }} />
      <SettingsNavItem icon="fa-solid fa-language" label="Language" sublabel="English (US)" active={activeKey === "appearance"} onClick={() => onSelect("appearance")} />

      {/* Privacy */}
      <div className="px-4 pt-4 pb-1">
        <span className="text-[11px] font-semibold text-neutral-400 uppercase tracking-widest">Privacy & Security</span>
      </div>
      <SettingsNavItem icon="fa-solid fa-user-shield" label="Private Account" active={false} onClick={() => onSelect("privacy")}
        toggle={{ checked: state.privateAccount, onChange: () => setState({ privateAccount: !state.privateAccount }) }} />
      <SettingsNavItem icon="fa-solid fa-shield-halved" label="Two-Factor Auth" active={false} onClick={() => onSelect("privacy")}
        toggle={{ checked: state.twoFactor, onChange: () => setState({ twoFactor: !state.twoFactor }) }} />
      <SettingsNavItem icon="fa-solid fa-ban" label="Blocked Users" active={activeKey === "privacy"} onClick={() => onSelect("privacy")} />

      {/* Help */}
      <div className="px-4 pt-4 pb-1">
        <span className="text-[11px] font-semibold text-neutral-400 uppercase tracking-widest">Help & Support</span>
      </div>
      <SettingsNavItem icon="fa-solid fa-circle-question" label="Help Center" active={activeKey === "help"} onClick={() => onSelect("help")} />
      <SettingsNavItem icon="fa-solid fa-circle-info" label="About Fan Budi" sublabel="v2.4.1" active={activeKey === "help"} onClick={() => onSelect("help")} />

      {/* Sign out */}
      <div className="px-4 pt-4 pb-1" />
      <SettingsNavItem icon="fa-solid fa-right-from-bracket" label="Sign Out" danger active={false} onClick={() => {}} />
      <div className="h-6" />
    </div>
  );
}

export function Settings(): JSX.Element {
  const [, navigate] = useLocation();
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const [state, setStateRaw] = useState<SettingsState>({
    pushNotifications: true,
    emailNotifications: false,
    gameAlerts: true,
    darkMode: false,
    privateAccount: false,
    twoFactor: false,
  });

  const setState = (partial: Partial<SettingsState>) =>
    setStateRaw((prev) => ({ ...prev, ...partial }));

  const handleMobileSelect = (key: string) => {
    setActiveKey(key);
  };

  return (
    <>
      {/* ─── MOBILE ─── */}
      <div className="flex lg:hidden flex-col w-full min-h-screen bg-white pb-[56px]">
        {activeKey ? (
          /* Detail view on mobile */
          <>
            <div className="sticky top-0 z-40 bg-white border-b border-neutral-200 flex items-center justify-between px-4 h-12">
              <button
                onClick={() => setActiveKey(null)}
                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-neutral-100 transition-colors"
              >
                <i className="fa-solid fa-chevron-left text-[13px] text-neutral-800" />
              </button>
              <span className="text-[15px] font-bold text-neutral-950">Settings</span>
              <div className="w-8" />
            </div>
            <DetailPanel activeKey={activeKey} state={state} setState={setState} />
          </>
        ) : (
          /* Main settings list on mobile */
          <>
            <div className="sticky top-0 z-40 bg-white border-b border-neutral-200 flex items-center justify-between px-4 h-12">
              <button
                onClick={() => window.history.back()}
                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-neutral-100 transition-colors"
              >
                <i className="fa-solid fa-chevron-left text-[13px] text-neutral-800" />
              </button>
              <span className="text-[15px] font-bold text-neutral-950">Settings</span>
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

      {/* ─── DESKTOP: left = nav list, center+right merged = detail ─── */}
      <div className="hidden lg:flex flex-col w-full min-h-screen bg-white">
        <div className="fixed top-0 left-0 right-0 z-50 bg-white">
          <DesktopNav />
        </div>
        <div className="flex fixed top-[72px] left-0 right-0 bottom-0 bg-neutral-100 justify-center overflow-hidden">
          <div className="flex w-full max-w-[1440px] bg-white min-h-0">

            {/* Left — Settings nav (356px) */}
            <div className="w-[356px] flex-shrink-0 border-r border-neutral-200 flex flex-col min-h-0 overflow-hidden">
              {/* Header */}
              <div className="flex items-center justify-between px-4 h-12 border-b border-neutral-200 flex-shrink-0">
                <button
                  onClick={() => window.history.back()}
                  className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-neutral-100 transition-colors"
                >
                  <i className="fa-solid fa-chevron-left text-[13px] text-neutral-800" />
                </button>
                <span className="text-[14px] font-bold text-neutral-950">Settings</span>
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

            {/* Center + Right merged — Detail panel */}
            <div className="flex-1 min-w-0 overflow-y-auto flex flex-col">
              <DetailPanel activeKey={activeKey} state={state} setState={setState} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
