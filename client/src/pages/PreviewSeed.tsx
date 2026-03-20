import { useState, useMemo, useCallback, useRef, useEffect } from "react";
import tsvRaw from "@assets/fan_budi_seed_content_1774014407732.tsv?raw";
import { NATION_AUTHORS_MAP } from "@/data/nations";

interface NationPost {
  nationId: string;
  postNumber: number;
  text: string;
}

interface NationImage {
  nationId: string;
  imageNumber: number;
  imageUrl: string;
  sourcePlatform: string;
  description: string;
}

interface FeedPost {
  postId: string;
  community: string;
  authorName: string;
  time: string;
  text: string;
  imageUrl?: string;
  sourcePlatform?: string;
  tags?: string;
}

interface ProfilePost {
  profileId: string;
  postNumber: number;
  imageUrl: string;
  sourcePlatform: string;
  caption: string;
  nation: string;
}

interface Clip {
  clipId: string;
  nationId: string;
  creatorName: string;
  creatorHandle: string;
  sport: string;
  caption: string;
  youtubeShortUrl: string;
  likes: string;
  comments: string;
  shares: string;
  comment1Author: string;
  comment1Text: string;
  comment2Author: string;
  comment2Text: string;
  comment3Author: string;
  comment3Text: string;
}

type PostType = "all" | "nation" | "feed" | "profile" | "clip";

interface UnifiedItem {
  type: "nation" | "feed" | "profile" | "clip";
  id: string;
  nationId: string;
  authorName: string;
  text: string;
  imageUrls: string[];
  raw: NationPost | FeedPost | ProfilePost | Clip;
}

function parseTsv(raw: string) {
  const lines = raw.split("\n");
  let section = "";
  const nationPosts: NationPost[] = [];
  const nationImages: NationImage[] = [];
  const feedPosts: FeedPost[] = [];
  const profilePosts: ProfilePost[] = [];
  const clips: Clip[] = [];

  for (const line of lines) {
    if (line.startsWith("## ")) {
      section = line.slice(3).trim();
      continue;
    }
    if (!line.trim() || line.startsWith("nation_id\t") || line.startsWith("post_id\t") || line.startsWith("profile_id\t") || line.startsWith("clip_id\t")) {
      continue;
    }
    const cols = line.split("\t");
    if (section === "nation_posts" && cols.length >= 3) {
      nationPosts.push({ nationId: cols[0].trim(), postNumber: parseInt(cols[1].trim()), text: cols[2].trim() });
    } else if (section === "nation_images" && cols.length >= 5) {
      nationImages.push({ nationId: cols[0].trim(), imageNumber: parseInt(cols[1].trim()), imageUrl: cols[2].trim(), sourcePlatform: cols[3].trim(), description: cols[4].trim() });
    } else if (section === "feed_posts" && cols.length >= 5) {
      feedPosts.push({ postId: cols[0].trim(), community: cols[1].trim(), authorName: cols[2].trim(), time: cols[3].trim(), text: cols[4].trim(), imageUrl: cols[5]?.trim() || undefined, sourcePlatform: cols[6]?.trim() || undefined, tags: cols[7]?.trim() || undefined });
    } else if (section === "profile_posts" && cols.length >= 6) {
      profilePosts.push({ profileId: cols[0].trim(), postNumber: parseInt(cols[1].trim()), imageUrl: cols[2].trim(), sourcePlatform: cols[3].trim(), caption: cols[4].trim(), nation: cols[5].trim() });
    } else if (section === "play_clips" && cols.length >= 16) {
      clips.push({ clipId: cols[0].trim(), nationId: cols[1].trim(), creatorName: cols[2].trim(), creatorHandle: cols[3].trim(), sport: cols[4].trim(), caption: cols[5].trim(), youtubeShortUrl: cols[6].trim(), likes: cols[7].trim(), comments: cols[8].trim(), shares: cols[9].trim(), comment1Author: cols[10].trim(), comment1Text: cols[11].trim(), comment2Author: cols[12].trim(), comment2Text: cols[13].trim(), comment3Author: cols[14].trim(), comment3Text: cols[15].trim() });
    }
  }

  return { nationPosts, nationImages, feedPosts, profilePosts, clips };
}

function getYoutubeEmbedUrl(shortsUrl: string) {
  const match = shortsUrl.match(/shorts\/([^?&]+)/);
  if (match) return `https://www.youtube.com/embed/${match[1]}`;
  return shortsUrl;
}

const failedImages = new Set<string>();

function BrokenImage({ src, alt, className, onFail }: { src: string; alt: string; className?: string; onFail?: (url: string) => void }) {
  const [failed, setFailed] = useState(() => failedImages.has(src));
  return (
    <div className={`relative ${className ?? ""}`} data-testid="img-wrapper">
      {failed ? (
        <div className="w-full h-full min-h-[80px] bg-neutral-100 dark:bg-neutral-800 border-2 border-red-500 flex flex-col items-center justify-center gap-1 rounded text-xs text-red-500 font-medium p-2">
          <span>IMAGE FAILED</span>
          <span className="text-neutral-400 text-[10px] break-all text-center max-w-full">{src}</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          className="w-full h-full object-cover rounded"
          onError={() => {
            failedImages.add(src);
            setFailed(true);
            onFail?.(src);
          }}
          data-testid="img-content"
        />
      )}
    </div>
  );
}

function FilterPill({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap ${
        active
          ? "bg-red-600 text-white"
          : "bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-700"
      }`}
      data-testid={`filter-pill-${label.toLowerCase().replace(/\s+/g, "-")}`}
    >
      {label}
    </button>
  );
}

function AutocompleteInput({ value, onChange, suggestions }: { value: string; onChange: (v: string) => void; suggestions: string[] }) {
  const [open, setOpen] = useState(false);
  const [focused, setFocused] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const filtered = useMemo(() => {
    if (!value.trim()) return suggestions.slice(0, 8);
    const lower = value.toLowerCase();
    return suggestions.filter(s => s.toLowerCase().includes(lower)).slice(0, 8);
  }, [value, suggestions]);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div ref={ref} className="relative">
      <input
        type="text"
        value={value}
        onChange={e => { onChange(e.target.value); setOpen(true); }}
        onFocus={() => { setFocused(true); setOpen(true); }}
        onBlur={() => setFocused(false)}
        placeholder="Filter by author..."
        className="w-full px-3 py-1.5 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-xs text-neutral-800 dark:text-neutral-200 placeholder:text-neutral-400 focus:outline-none focus:ring-1 focus:ring-red-500"
        data-testid="input-author-filter"
      />
      {value && (
        <button
          onClick={() => { onChange(""); setOpen(false); }}
          className="absolute right-2 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600 text-xs"
          data-testid="button-clear-author"
        >
          ✕
        </button>
      )}
      {open && filtered.length > 0 && (
        <div className="absolute z-50 top-full mt-1 left-0 right-0 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 rounded-lg shadow-lg max-h-48 overflow-y-auto">
          {filtered.map(name => (
            <button
              key={name}
              className="w-full text-left px-3 py-1.5 text-xs text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
              onMouseDown={e => e.preventDefault()}
              onClick={() => { onChange(name); setOpen(false); }}
              data-testid={`autocomplete-option-${name.replace(/\s+/g, "-").toLowerCase()}`}
            >
              {name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function PreviewSeed() {
  const { nationPosts, nationImages, feedPosts, profilePosts, clips } = useMemo(() => parseTsv(tsvRaw), []);

  const [postTypeFilter, setPostTypeFilter] = useState<PostType>("all");
  const [nationFilter, setNationFilter] = useState<string>("all");
  const [authorFilter, setAuthorFilter] = useState("");
  const [showFailedOnly, setShowFailedOnly] = useState(false);
  const [, forceUpdate] = useState(0);

  const handleImageFail = useCallback(() => {
    forceUpdate(n => n + 1);
  }, []);

  const nationImagesByNation = useMemo(() => {
    const map: Record<string, NationImage[]> = {};
    for (const img of nationImages) {
      if (!map[img.nationId]) map[img.nationId] = [];
      map[img.nationId].push(img);
    }
    for (const id of Object.keys(map)) {
      map[id].sort((a, b) => a.imageNumber - b.imageNumber);
    }
    return map;
  }, [nationImages]);

  const allNationIds = useMemo(() => {
    const ids = new Set<string>();
    for (const p of nationPosts) ids.add(p.nationId);
    for (const p of feedPosts) {
      const nid = p.community.toLowerCase().replace(/\s+/g, "-");
      ids.add(nid);
    }
    for (const p of profilePosts) ids.add(p.nation);
    for (const c of clips) ids.add(c.nationId);
    return Array.from(ids).sort();
  }, [nationPosts, feedPosts, profilePosts, clips]);

  const allAuthorNames = useMemo(() => {
    const names = new Set<string>();
    for (const authors of Object.values(NATION_AUTHORS_MAP)) {
      for (const a of authors) names.add(a.name);
    }
    for (const p of feedPosts) names.add(p.authorName);
    for (const p of profilePosts) names.add(p.profileId);
    for (const c of clips) names.add(c.creatorName);
    return Array.from(names).sort();
  }, [feedPosts, profilePosts, clips]);

  const unifiedItems = useMemo(() => {
    const items: UnifiedItem[] = [];

    const sortedNationPosts = [...nationPosts].sort((a, b) => a.nationId.localeCompare(b.nationId) || a.postNumber - b.postNumber);
    const imgIdxMap: Record<string, number> = {};
    for (const post of sortedNationPosts) {
      const authors = NATION_AUTHORS_MAP[post.nationId] ?? [];
      const author = authors[(post.postNumber - 1) % authors.length];
      const isImagePost = post.postNumber % 3 === 0;
      const imgs: string[] = [];
      if (isImagePost) {
        const nationImgs = nationImagesByNation[post.nationId] ?? [];
        if (nationImgs.length > 0) {
          if (!(post.nationId in imgIdxMap)) imgIdxMap[post.nationId] = 0;
          imgs.push(nationImgs[imgIdxMap[post.nationId] % nationImgs.length].imageUrl);
          imgIdxMap[post.nationId]++;
        }
      }
      items.push({
        type: "nation",
        id: `nation-${post.nationId}-${post.postNumber}`,
        nationId: post.nationId,
        authorName: author?.name ?? "Unknown",
        text: post.text,
        imageUrls: imgs,
        raw: post,
      });
    }

    for (const post of feedPosts) {
      items.push({
        type: "feed",
        id: `feed-${post.postId}`,
        nationId: post.community.toLowerCase().replace(/\s+/g, "-"),
        authorName: post.authorName,
        text: post.text,
        imageUrls: post.imageUrl ? [post.imageUrl] : [],
        raw: post,
      });
    }

    for (const post of profilePosts) {
      items.push({
        type: "profile",
        id: `profile-${post.profileId}-${post.postNumber}`,
        nationId: post.nation,
        authorName: post.profileId,
        text: post.caption,
        imageUrls: [post.imageUrl],
        raw: post,
      });
    }

    for (const clip of clips) {
      items.push({
        type: "clip",
        id: `clip-${clip.clipId}`,
        nationId: clip.nationId,
        authorName: clip.creatorName,
        text: clip.caption,
        imageUrls: [],
        raw: clip,
      });
    }

    return items;
  }, [nationPosts, nationImagesByNation, feedPosts, profilePosts, clips]);

  const filteredItems = useMemo(() => {
    let items = unifiedItems;

    if (postTypeFilter !== "all") {
      items = items.filter(i => i.type === postTypeFilter);
    }

    if (nationFilter !== "all") {
      items = items.filter(i => i.nationId === nationFilter);
    }

    if (authorFilter.trim()) {
      const lower = authorFilter.toLowerCase();
      items = items.filter(i => i.authorName.toLowerCase().includes(lower));
    }

    if (showFailedOnly) {
      items = items.filter(i => i.imageUrls.some(url => failedImages.has(url)));
    }

    return items;
  }, [unifiedItems, postTypeFilter, nationFilter, authorFilter, showFailedOnly]);

  const counts = useMemo(() => ({
    all: unifiedItems.length,
    nation: unifiedItems.filter(i => i.type === "nation").length,
    feed: unifiedItems.filter(i => i.type === "feed").length,
    profile: unifiedItems.filter(i => i.type === "profile").length,
    clip: unifiedItems.filter(i => i.type === "clip").length,
    failed: failedImages.size,
  }), [unifiedItems]);

  const clearAll = () => {
    setPostTypeFilter("all");
    setNationFilter("all");
    setAuthorFilter("");
    setShowFailedOnly(false);
  };

  const hasActiveFilters = postTypeFilter !== "all" || nationFilter !== "all" || authorFilter.trim() !== "" || showFailedOnly;

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950">
      <div className="sticky top-0 z-40 bg-white/95 dark:bg-neutral-900/95 backdrop-blur border-b border-neutral-200 dark:border-neutral-800">
        <div className="max-w-6xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h1 className="text-lg font-bold text-neutral-900 dark:text-neutral-100">Seed Content Preview</h1>
              <p className="text-[11px] text-yellow-600 dark:text-yellow-400 font-medium">Read-only preview — does not modify live data</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs text-neutral-500">{filteredItems.length} of {unifiedItems.length} items</span>
              {hasActiveFilters && (
                <button
                  onClick={clearAll}
                  className="text-xs text-red-600 hover:text-red-700 font-medium"
                  data-testid="button-clear-filters"
                >
                  Clear filters
                </button>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1 mr-2">
              <span className="text-[10px] font-semibold text-neutral-400 uppercase tracking-wider mr-1">Type</span>
              <FilterPill label={`All (${counts.all})`} active={postTypeFilter === "all"} onClick={() => setPostTypeFilter("all")} />
              <FilterPill label={`Nation (${counts.nation})`} active={postTypeFilter === "nation"} onClick={() => setPostTypeFilter("nation")} />
              <FilterPill label={`Feed (${counts.feed})`} active={postTypeFilter === "feed"} onClick={() => setPostTypeFilter("feed")} />
              <FilterPill label={`Profile (${counts.profile})`} active={postTypeFilter === "profile"} onClick={() => setPostTypeFilter("profile")} />
              <FilterPill label={`Clips (${counts.clip})`} active={postTypeFilter === "clip"} onClick={() => setPostTypeFilter("clip")} />
            </div>

            <div className="flex items-center gap-1 mr-2">
              <span className="text-[10px] font-semibold text-neutral-400 uppercase tracking-wider mr-1">Nation</span>
              <select
                value={nationFilter}
                onChange={e => setNationFilter(e.target.value)}
                className="px-2 py-1.5 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-xs text-neutral-700 dark:text-neutral-300 focus:outline-none focus:ring-1 focus:ring-red-500"
                data-testid="select-nation-filter"
              >
                <option value="all">All nations</option>
                {allNationIds.map(id => (
                  <option key={id} value={id}>{id}</option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-1 mr-2 min-w-[180px]">
              <span className="text-[10px] font-semibold text-neutral-400 uppercase tracking-wider mr-1">Author</span>
              <AutocompleteInput value={authorFilter} onChange={setAuthorFilter} suggestions={allAuthorNames} />
            </div>

            <button
              onClick={() => setShowFailedOnly(f => !f)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                showFailedOnly
                  ? "bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-300 ring-1 ring-red-400"
                  : "bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-700"
              }`}
              data-testid="button-failed-images-filter"
            >
              <span className="w-2 h-2 rounded-full bg-red-500 inline-block" />
              Failed images ({failedImages.size})
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-6">
        {filteredItems.length === 0 ? (
          <div className="text-center py-20 text-neutral-400">
            <p className="text-lg mb-1">No items match your filters</p>
            <p className="text-sm">Try adjusting or clearing the filters above.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3">
            {filteredItems.map(item => (
              <ItemCard key={item.id} item={item} onImageFail={handleImageFail} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function ItemCard({ item, onImageFail }: { item: UnifiedItem; onImageFail: (url: string) => void }) {
  const typeBadge = {
    nation: { label: "Nation Post", color: "bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300" },
    feed: { label: "Feed Post", color: "bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300" },
    profile: { label: "Profile Post", color: "bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300" },
    clip: { label: "Clip", color: "bg-orange-100 dark:bg-orange-900/40 text-orange-700 dark:text-orange-300" },
  }[item.type];

  if (item.type === "nation") {
    const post = item.raw as NationPost;
    const authors = NATION_AUTHORS_MAP[post.nationId] ?? [];
    const author = authors[(post.postNumber - 1) % authors.length];
    return (
      <div className="bg-white dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800 rounded-xl p-4" data-testid={`item-${item.id}`}>
        <div className="flex items-center gap-2 mb-2">
          <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${typeBadge.color}`}>{typeBadge.label}</span>
          <span className="text-[10px] text-neutral-400">{post.nationId} #{post.postNumber}</span>
          {post.postNumber % 3 === 0 && <span className="text-[10px] bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 px-1.5 rounded">+image</span>}
        </div>
        <div className="flex items-start gap-2.5">
          {author ? (
            <img src={author.avatar} alt={author.name} className="w-8 h-8 rounded-full object-cover flex-shrink-0" onError={e => { (e.target as HTMLImageElement).src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='32' viewBox='0 0 32 32'%3E%3Ccircle cx='16' cy='16' r='16' fill='%23ddd'/%3E%3C/svg%3E"; }} />
          ) : (
            <div className="w-8 h-8 rounded-full bg-neutral-200 dark:bg-neutral-700 flex-shrink-0" />
          )}
          <div className="flex-1 min-w-0">
            <span className="text-xs font-semibold text-neutral-800 dark:text-neutral-100">{author?.name ?? "Unknown"}</span>
            <p className="text-xs text-neutral-600 dark:text-neutral-300 mt-1">{post.text}</p>
          </div>
        </div>
        {item.imageUrls.length > 0 && (
          <div className="mt-3">
            <BrokenImage src={item.imageUrls[0]} alt="nation post image" className="h-40 w-full" onFail={onImageFail} />
          </div>
        )}
      </div>
    );
  }

  if (item.type === "feed") {
    const post = item.raw as FeedPost;
    return (
      <div className="bg-white dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800 rounded-xl p-4" data-testid={`item-${item.id}`}>
        <div className="flex items-center gap-2 mb-2">
          <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${typeBadge.color}`}>{typeBadge.label}</span>
          <span className="text-[10px] text-neutral-400">{post.community} · {post.time}</span>
          {post.tags && (
            <div className="ml-auto flex gap-1 flex-wrap justify-end">
              {post.tags.split(",").map(t => (
                <span key={t} className="text-[10px] bg-neutral-100 dark:bg-neutral-800 text-neutral-500 px-1.5 py-0.5 rounded">{t.trim()}</span>
              ))}
            </div>
          )}
        </div>
        <div className="flex items-start gap-2.5">
          <div className="w-8 h-8 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center text-xs font-bold text-red-600 flex-shrink-0">
            {post.authorName.charAt(0)}
          </div>
          <div className="flex-1 min-w-0">
            <span className="text-xs font-semibold text-neutral-800 dark:text-neutral-100">{post.authorName}</span>
            <p className="text-sm text-neutral-600 dark:text-neutral-300 mt-1">{post.text}</p>
          </div>
        </div>
        {post.imageUrl && (
          <div className="mt-3">
            <BrokenImage src={post.imageUrl} alt="feed post image" className="h-48 w-full rounded-lg" onFail={onImageFail} />
          </div>
        )}
      </div>
    );
  }

  if (item.type === "profile") {
    const post = item.raw as ProfilePost;
    return (
      <div className="bg-white dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800 rounded-xl p-4" data-testid={`item-${item.id}`}>
        <div className="flex items-center gap-2 mb-2">
          <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${typeBadge.color}`}>{typeBadge.label}</span>
          <span className="text-[10px] text-neutral-400 capitalize">{post.profileId} · {post.nation} · #{post.postNumber}</span>
        </div>
        <div className="flex gap-3">
          <BrokenImage src={post.imageUrl} alt={`profile ${post.profileId}`} className="h-28 w-28 flex-shrink-0 rounded-lg" onFail={onImageFail} />
          <div className="flex-1 min-w-0">
            <span className="text-xs font-semibold text-neutral-800 dark:text-neutral-100 capitalize">{post.profileId}</span>
            <p className="text-xs text-neutral-600 dark:text-neutral-300 mt-1">{post.caption}</p>
            <span className="text-[10px] text-neutral-400 mt-1 inline-block">{post.sourcePlatform}</span>
          </div>
        </div>
      </div>
    );
  }

  if (item.type === "clip") {
    const clip = item.raw as Clip;
    return (
      <div className="bg-white dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800 rounded-xl overflow-hidden" data-testid={`item-${item.id}`}>
        <div className="flex items-center gap-2 px-4 pt-3 mb-2">
          <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${typeBadge.color}`}>{typeBadge.label}</span>
          <span className="text-[10px] text-neutral-400">{clip.nationId} · {clip.sport}</span>
        </div>
        <div className="flex gap-4 px-4 pb-3">
          <div className="w-48 flex-shrink-0">
            <div className="aspect-[9/16] max-h-64 w-full">
              <iframe
                src={getYoutubeEmbedUrl(clip.youtubeShortUrl)}
                className="w-full h-full rounded-lg"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                title={clip.caption}
                loading="lazy"
              />
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-7 h-7 rounded-full bg-neutral-200 dark:bg-neutral-700 flex items-center justify-center text-xs font-bold text-neutral-600 dark:text-neutral-300">
                {clip.creatorName.charAt(0)}
              </div>
              <div>
                <div className="text-xs font-semibold text-neutral-800 dark:text-neutral-100">{clip.creatorName}</div>
                <div className="text-[10px] text-neutral-400">{clip.creatorHandle}</div>
              </div>
            </div>
            <p className="text-xs text-neutral-600 dark:text-neutral-300 mb-2">{clip.caption}</p>
            <div className="flex gap-3 text-[10px] text-neutral-400 mb-2">
              <span>{Number(clip.likes).toLocaleString()} likes</span>
              <span>{Number(clip.comments).toLocaleString()} comments</span>
              <span>{Number(clip.shares).toLocaleString()} shares</span>
            </div>
            <div className="border-t border-neutral-100 dark:border-neutral-800 pt-2 space-y-1">
              {[
                { author: clip.comment1Author, text: clip.comment1Text },
                { author: clip.comment2Author, text: clip.comment2Text },
                { author: clip.comment3Author, text: clip.comment3Text },
              ].map((c, i) => (
                <div key={i} className="text-[10px] text-neutral-600 dark:text-neutral-400">
                  <span className="font-semibold text-neutral-700 dark:text-neutral-300">{c.author}</span> {c.text}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
