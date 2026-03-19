type Listener = () => void;
const listeners: Set<Listener> = new Set();
const followedIds = new Set<string>();

export const followStore = {
  isFollowing(id: string): boolean {
    return followedIds.has(id);
  },
  toggle(id: string): void {
    if (followedIds.has(id)) {
      followedIds.delete(id);
    } else {
      followedIds.add(id);
    }
    listeners.forEach((l) => l());
  },
  getFollowed(): string[] {
    return Array.from(followedIds);
  },
};

export function subscribeToFollow(listener: Listener): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
