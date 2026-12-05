export type SeedPost = {
  id: string;
  author: string;
  handle: string;
  avatar: string;
  time: string;
  title: string;
  content: string;
  image?: string;
  video?: string;
  anime: string;
  category: string;
  likes: number;
  comments: number;
  shares: number;
  liked?: boolean;
  saved?: boolean;
  isOwn?: boolean;
};

const STORAGE_KEY = "anime-posts";

const seedPosts: SeedPost[] = [
  {
    id: "1",
    author: "Anime World Kenya",
    handle: "@animekenya",
    avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=AnimeKenya",
    time: "1h ago",
    title: "BREAKING: THE ONE PIECE Remake Drops Feb 4 on Netflix!",
    content: "HUGE NEWS! WIT Studio's THE ONE PIECE remake is coming February 4, 2027! All 7 episodes of East Blue saga at once! Original voices for Luffy, Zoro, Nami, Usopp, Sanji and Shanks are RETURNING! This is the remake we've been waiting 25 years for! Are you re-watching from episode 1? 🏴‍☠️ Watch the trailer below!",
    image: "https://images.unsplash.com/photo-1541562232579-512a21360020?w=800&q=80",
    video: "https://www.youtube.com/watch?v=8hm7M8DzbT8",
    anime: "One Piece",
    category: "News",
    likes: 512,
    comments: 128,
    shares: 89,
    liked: false,
    saved: false,
  },
  {
    id: "2",
    author: "Salim",
    handle: "@salim",
    avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=Salim",
    time: "2h ago",
    title: "One Punch Man Season 3 Part 2 - Jan 9! Saitama is BACK!",
    content: "CONFIRMED! One Punch Man Season 3 Part 2 premieres January 9, 2027! New trailer just dropped with 2 new cast members. Saitama vs Garou is about to break the internet! Who has been waiting since 2019 for this? I know I have! One punch is all it takes! 👊 Watch trailer!",
    image: "https://images.unsplash.com/photo-1601850494422-3cf14624b0b3?w=800&q=80",
    video: "https://www.youtube.com/watch?v=2JAElThbKrA",
    anime: "One Punch Man",
    category: "News",
    likes: 389,
    comments: 94,
    shares: 56,
    liked: false,
    saved: false,
  },
  {
    id: "3",
    author: "Roseline",
    handle: "@roseline",
    avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=Roseline",
    time: "3h ago",
    title: "Jujutsu Kaisen Season 3: Culling Game - Jan 9!",
    content: "JJK is BACK! Season 3 Culling Game Part 1 starts January 9! 6 NEW cast members including Kazuya Nakai and Tomokazu Sugita just announced! Yuji, Megumi, Yuta - everyone is going to fight! This is going to be the darkest season yet. Are you ready to cry again? 😭 Watch trailer!",
    image: "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=800&q=80",
    video: "https://www.youtube.com/watch?v=UPx5xJyB3Tg",
    anime: "Jujutsu Kaisen",
    category: "News",
    likes: 445,
    comments: 112,
    shares: 67,
    liked: false,
    saved: false,
  },
  {
    id: "4",
    author: "Kevin Otieno",
    handle: "@kevin",
    avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=Kevin",
    time: "5h ago",
    title: "SAKAMOTO DAYS Season 2 - Jan 18 on Netflix!",
    content: "Let's gooo! SAKAMOTO DAYS Season 2 premieres January 18, 2027 on TV Tokyo + Netflix worldwide! Creepy Nuts is doing the opening theme! Manga just ended after 6 years, but anime is just getting started. Taro Sakamoto - the coolest ex-hitman ever! Who's watching day 1? Watch trailer!",
    image: "https://images.unsplash.com/photo-1613376023733-0a73315d9b06?w=800&q=80",
    video: "https://www.youtube.com/watch?v=1p4c5eG1f0E",
    anime: "Sakamoto Days",
    category: "News",
    likes: 298,
    comments: 67,
    shares: 34,
    liked: false,
    saved: false,
  },
  {
    id: "5",
    author: "Anime World Kenya",
    handle: "@animekenya",
    avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=AnimeKenya",
    time: "7h ago",
    title: "Re:ZERO Season 5 OFFICIALLY Announced!",
    content: "IT'S HAPPENING! Re:ZERO Season 5 is officially in production! Announced at the 10th anniversary event with a teaser of Subaru and Rem! No date yet, but it's CONFIRMED! After Season 4, we need Season 5 NOW! Who is Team Rem? 🙋‍♂️ Watch teaser!",
    image: "https://images.unsplash.com/photo-1541562232579-512a21360020?w=800&q=80",
    video: "https://www.youtube.com/watch?v=6tP0bKkB1aU",
    anime: "Re:Zero",
    category: "News",
    likes: 367,
    comments: 88,
    shares: 45,
    liked: false,
    saved: false,
  },
  {
    id: "6",
    author: "Achieng",
    handle: "@achieng",
    avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=Achieng",
    time: "9h ago",
    title: "Apothecary Diaries Movie OUT Dec 11! Maomao is Back!",
    content: "Mark your calendars! The Apothecary Diaries: The Late Lady's Treasure movie opens in Japan Dec 11, 2026! Final trailer just dropped! Maomao + Jinshi solving another mystery! Plus Season 3 is airing every Friday! Best girl Maomao deserves all the love! 💊 Watch trailer!",
    image: "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=800&q=80",
    video: "https://www.youtube.com/watch?v=4x3QZg2a1aY",
    anime: "The Apothecary Diaries",
    category: "News",
    likes: 276,
    comments: 54,
    shares: 29,
    liked: false,
    saved: false,
  },
  {
    id: "7",
    author: "Brian K.",
    handle: "@brian",
    avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=Brian",
    time: "12h ago",
    title: "JoJo Steel Ball Run Stage 4 - June 25, 2027 on Netflix!",
    content: "Johnny and Gyro are NOT done! Steel Ball Run Stages 4-6 confirmed for June 25, 2027! 12 episodes, every Friday on Netflix! Stage 3 just finished Dec 4! This is the BEST JoJo arc ever - fight me in comments! Who's your favourite Steel Ball Run character? Watch trailer!",
    image: "https://images.unsplash.com/photo-1601850494422-3cf14624b0b3?w=800&q=80",
    video: "https://www.youtube.com/watch?v=9m2a1q1a1aQ",
    anime: "JoJo's Bizarre Adventure",
    category: "News",
    likes: 198,
    comments: 43,
    shares: 21,
    liked: false,
    saved: false,
  },
  {
    id: "8",
    author: "Faith W.",
    handle: "@faith",
    avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=Faith",
    time: "1d ago",
    title: "DAN DA DAN Season 3 Confirmed for 2027!",
    content: "YESSS! DAN DA DAN Season 3 confirmed for 2027! Science SARU is back! New key visual hints at a mysterious girl wearing a space monster?! Momo and Okarun's crazy ghost + alien adventures continue! This anime is pure chaos and I LOVE it! 👻👽 Watch trailer!",
    image: "https://images.unsplash.com/photo-1613376023733-0a73315d9b06?w=800&q=80",
    video: "https://www.youtube.com/watch?v=5k1a2b3c4dE",
    anime: "Dandadan",
    category: "News",
    likes: 423,
    comments: 98,
    shares: 61,
    liked: false,
    saved: false,
  },
  {
    id: "9",
    author: "Dennis M.",
    handle: "@dennis",
    avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=Dennis",
    time: "1d ago",
    title: "Classroom of the Elite Season 5 Coming 2027 - Two Parts!",
    content: "Ayanokoji is back! Classroom of the Elite Season 5 confirmed for 2027 in TWO PARTS! Adapting Year 2 Second Semester arc! Lerche animating again! Ayanokoji's mind games are the best in anime - no one can outsmart him! Who else thinks he's the smartest anime character ever? Watch teaser!",
    image: "https://images.unsplash.com/photo-1541562232579-512a21360020?w=800&q=80",
    video: "https://www.youtube.com/watch?v=7h8i9j0k1lM",
    anime: "Classroom of the Elite",
    category: "News",
    likes: 245,
    comments: 59,
    shares: 18,
    liked: false,
    saved: false,
  },
  {
    id: "10",
    author: "Salim",
    handle: "@salim",
    avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=Salim",
    time: "1d ago",
    title: "January 2027 Is INSANE! 10 Anime Dropping Same Month!",
    content: "Guys, January 2027 is going to BREAK us! Look at this list:\n🔥 Jan 5 - Marriage Toxin S2\n🔥 Jan 6 - Bride of the Barrier Master\n🔥 Jan 9 - One Punch Man + Jujutsu Kaisen\n🔥 Jan 10 - Red Cat Ramen S2 + Akane-banashi S2\n🔥 Jan 11 - Giant Ojosama\n🔥 Jan 18 - Sakamoto Days S2\n\nMy watchlist is FULL! Which one are YOU watching first? Comment below! Watch Winter 2027 preview!",
    image: "https://images.unsplash.com/photo-1613376023733-0a73315d9b06?w=800&q=80",
    video: "https://www.youtube.com/watch?v=3n4o5p6q7rS",
    anime: "Winter 2027",
    category: "News",
    likes: 512,
    comments: 156,
    shares: 98,
    liked: false,
    saved: false,
  },
];
export type Post = {
  id: string;
  username: string;
  text: string;
  anime: string;
  media: string;
  mediaType: "image" | "video" | "";
  likes: number;
  createdAt: number;
};

export type NewPost = Pick<Post, "username" | "text" | "anime" | "media" | "mediaType">;

const SAVED_KEY = "saved-posts";

const initialPosts: Post[] = seedPosts.map((p, i) => ({
  id: `seed-${p.id}`,
  username: p.author,
  text: `${p.title}\n\n${p.content}`,
  anime: p.anime,
  media: p.image ?? "",
  mediaType: p.image ? "image" : "",
  likes: p.likes,
  createdAt: Date.UTC(2026, 11, 5) - i * 60_000,
}));

const hasStorage = () => typeof window !== "undefined" && typeof localStorage !== "undefined";

export function formatLikes(n: number) {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1).replace(".0", "") + "M";
  if (n >= 1000) return (n / 1000).toFixed(1).replace(".0", "") + "K";
  return n.toString();
}

export function formatPostDate(createdAt: number) {
  return new Date(createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

export function postExcerpt(post: Post, length = 150) {
  return post.text.length <= length ? post.text : post.text.slice(0, length) + "...";
}

export function getPosts(): Post[] {
  if (!hasStorage()) return initialPosts;
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === null) return initialPosts;
  const parsed: unknown = JSON.parse(saved);
  return Array.isArray(parsed) ? (parsed as Post[]) : initialPosts;
}

export function savePosts(posts: Post[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
  } catch {
    throw new Error("Your post is too big to save on this device. Try a smaller file.");
  }
}

export function getPostById(id: string) {
  return getPosts().find((p) => p.id === id);
}

export function createPost(data: NewPost): Post {
  const text = data.text.trim();
  if (!text && !data.media) throw new Error("Write something or add a picture or video first.");
  const post: Post = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    username: data.username.trim() || "Anonymous",
    text,
    anime: data.anime.trim(),
    media: data.media,
    mediaType: data.media ? data.mediaType : "",
    likes: 0,
    createdAt: Date.now(),
  };
  savePosts([post, ...getPosts()]);
  return post;
}

export const savePost = createPost;

export function deletePost(id: string) {
  const posts = getPosts().filter((p) => p.id !== id);
  savePosts(posts);
  return posts;
}

export function toggleLike(id: string) {
  const posts = getPosts().map((p) => (p.id === id ? { ...p, likes: p.likes + 1 } : p));
  savePosts(posts);
  return posts;
}

export function getSavedIds(): string[] {
  if (!hasStorage()) return [];
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(SAVED_KEY) ?? "[]");
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === "string") : [];
  } catch {
    return [];
  }
}

export function toggleSave(id: string) {
  const ids = getSavedIds();
  const next = ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id];
  localStorage.setItem(SAVED_KEY, JSON.stringify(next));
  return next;
}

export function clearAllPosts() {
  if (hasStorage()) localStorage.setItem(STORAGE_KEY, "[]");
  return [];
}
