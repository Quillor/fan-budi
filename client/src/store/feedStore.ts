export interface NewPostPollOption {
  label: string;
  votes: number;
}

export interface NewPostPollData {
  options: NewPostPollOption[];
  totalVotes: number;
  userVotedIndex?: number;
  closed?: boolean;
  winnerIndex?: number;
}

export interface NewPost {
  id: string;
  variant: "create" | "comment" | "reply";
  text: string;
  image?: string;
  video?: string;
  nation?: string;
  nationName?: string;
  game?: string;
  gameName?: string;
  location?: string;
  tags: string[];
  parentPostId?: string;
  parentCommentId?: string;
  avatar: string;
  name: string;
  time: string;
  community: string;
  likes: number;
  comments: number;
  shares: number;
  commentsList: any[];
  poll?: NewPostPollData;
}

type Listener = () => void;
const listeners: Set<Listener> = new Set();
export const feedStore: { posts: NewPost[]; comments: Record<string, NewPost[]> } = {
  posts: [],
  comments: {},
};

export function addPost(post: NewPost) {
  feedStore.posts.unshift(post);
  listeners.forEach((l) => l());
}

export function addComment(postId: string, comment: NewPost) {
  if (!feedStore.comments[postId]) feedStore.comments[postId] = [];
  feedStore.comments[postId].push(comment);
  listeners.forEach((l) => l());
}

export function subscribeToFeed(listener: Listener) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

export function getPostsForNation(nationId: string): NewPost[] {
  return feedStore.posts.filter((p) => p.nation === nationId);
}
