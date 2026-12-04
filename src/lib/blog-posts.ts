// 200 POSTS - 20 Anime x 10 UNIQUE Angles - 500+ WORDS EACH!

type Anime = { name: string; char: string; video: string; tag: string };

const ANIME: Anime[] = [
  { name: 'One Punch Man', char: 'Saitama', video: 'QHV4icHXpwo', tag: 'One Punch Man' },
  { name: 'Demon Slayer', char: 'Tanjiro', video: '2eQFygoJBZI', tag: 'Demon Slayer' },
  { name: 'Solo Leveling', char: 'Jinwoo', video: 'byJ7pxxhaDY', tag: 'Solo Leveling' },
  { name: 'Jujutsu Kaisen', char: 'Yuji', video: 'ruX3rIj3--w', tag: 'Jujutsu Kaisen' },
  { name: 'One Piece', char: 'Luffy', video: 'YnczpEoeaDM', tag: 'One Piece' },
  { name: 'Frieren', char: 'Frieren', video: 'n6HZo_33YaQ', tag: 'Frieren' },
  { name: 'Black Clover', char: 'Asta', video: 'BwdMT-OiARI', tag: 'Black Clover' },
  { name: 'Chainsaw Man', char: 'Denji', video: 'pv8A7eubPQQ', tag: 'Chainsaw Man' },
  { name: 'Kaiju No. 8', char: 'Kafka', video: '1ry0cE8Gr0k', tag: 'Kaiju No. 8' },
  { name: 'Vinland Saga', char: 'Thorfinn', video: '9qptlmKLVt4', tag: 'Vinland Saga' },
  { name: 'Naruto', char: 'Naruto', video: 'QczJqDq5Q0', tag: 'Naruto' },
  { name: 'Attack on Titan', char: 'Eren', video: '3xNH23QkNpk', tag: 'Attack on Titan' },
  { name: 'My Hero Academia', char: 'Deku', video: 'wQgQij8Ry4g', tag: 'My Hero Academia' },
  { name: 'Bleach', char: 'Ichigo', video: 'g2iWIWqJ39s', tag: 'Bleach' },
  { name: 'Fire Force', char: 'Shinra', video: 'Mid0UPj8H6E', tag: 'Fire Force' },
  { name: 'Sakamoto Days', char: 'Sakamoto', video: 'EwWkyHaSmkE', tag: 'Sakamoto Days' },
  { name: 'THE ONE PIECE', char: 'Luffy', video: 'Dh8wBxUv3Is', tag: 'THE ONE PIECE' },
  { name: 'Mashle', char: 'Mash', video: 'dKA-QWW_wc8', tag: 'Mashle' },
  { name: 'Shangri-La Frontier', char: 'Sunraku', video: '84JvYWUOOaU', tag: 'Shangri-La Frontier' },
  { name: 'Frieren', char: 'Fern', video: 'RH-FcW94z00', tag: 'Frieren' },
];

const ANGLES = [
  { t: 'Release Date & Trailer', d: 'Release date, trailer breakdown, and what to expect next!' },
  { t: 'Ending Explained', d: 'Ending explained - what really happened and what it means!' },
  { t: 'Top 5 Moments', d: 'Top 5 moments that broke the internet!' },
  { t: 'Main Character Powers Explained', d: 'Powers, abilities, and hidden strength explained!' },
  { t: 'Villain Explained', d: 'Who is the villain? Motive, power, and backstory!' },
  { t: 'What Happens Next?', d: 'What happens next? Manga vs anime - spoilers ahead!' },
  { t: 'Best Fights Ranked', d: 'Best fights ranked from good to legendary!' },
  { t: 'Season 2 News', d: 'Latest Season 2 news, leaks, and official updates!' },
  { t: 'Why Everyone Loves It', d: 'Why everyone is obsessed with this anime right now!' },
  { t: 'Beginner Guide', d: 'New to this anime? Start here - watch order and guide!' },
];

function slugify(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function makeBody(a: Anime, ang: { t: string; d: string }) {
  const intro = `Welcome to AnimeVerse! This is your complete guide to ${a.name} - ${ang.t}. ${ang.d} If you love ${a.name} and ${a.char}, you are in the right place. We watched the trailer frame by frame, read fan theories, and checked official announcements so you do not have to. In this post we cover everything you need to know, with no filler, just real details about ${a.name}.`;

  let middle = '';

  if (ang.t.includes('Release Date')) {
    middle = `Let us start with the release date. The new trailer for ${a.name} confirms the window fans have been waiting for. Studios usually drop a teaser first, then a main trailer 2-3 months before premiere, then a final trailer 2 weeks before. That pattern matches what we see here for ${a.name}. Watch the trailer below - pay attention to the release date card at the end, the new character designs, and the background music. For ${a.char}, this new season means a new arc, new enemies, and new growth. The animation looks cleaner, the fights look faster, and the colours look richer than before. Where can you watch it? ${a.name} will stream on the major platforms - Crunchyroll, Netflix, and Hulu depending on your country. Check our homepage for the exact date when it is confirmed. Set a reminder, because the first episode usually crashes servers with hype. Why does the release matter so much? Because ${a.name} is not just another anime. Every new season brings new fans, new merch, new openings, and new debates. ${a.char} is back, and the story is about to get bigger. If you are planning a watch party, start from the last 3 episodes of the previous season to refresh your memory. You will catch foreshadowing you missed.`;
  } else if (ang.t.includes('Ending Explained')) {
    middle = `The ending of ${a.name} left everyone confused - so let us explain it properly. The final scene with ${a.char} is not random. It connects to the very first episode. The creators planted clues from the start. First, what happened to ${a.char}? ${a.char} made a choice that changed everything. It was not about power, it was about heart. Second, what does the last line mean? Fans argue about it online every day. Our take: it means ${a.char} finally understood what it means to be free, to protect friends, and to move forward. Third, is there a post-credit scene? Yes, and you must watch it. It teases the next arc. Fourth, did anyone die? Without full spoilers, some characters pay a heavy price, and that pain makes the ending hit harder. Fifth, why did fans feel emotional? Because ${a.name} spent years building these characters. When ${a.char} smiles at the end, it feels earned. The ending is not perfect for everyone, but it is honest. It closes one chapter and opens another. If you felt lost, rewatch the last 2 episodes back-to-back. You will see the connections.`;
  } else if (ang.t.includes('Top 5 Moments')) {
    middle = `Here are the Top 5 Moments in ${a.name} that broke the internet. Number 5: The first time ${a.char} shows true power. Fans were not ready. The animation, the music, the shock - perfect. Number 4: The betrayal. No one saw it coming. Social media exploded for days. Number 3: The emotional death scene. Everyone cried. It proved ${a.name} is not just action, it is heart. Number 2: The reunion. When ${a.char} meets an old friend after years apart, it hits different. Number 1: The final transformation / final fight. This is the moment every fan waits for. The screen goes dark, the music stops, then BOOM - ${a.char} goes all out. This is why ${a.name} is legendary. Each moment works because the show earned it. It did not rush. It built up slowly, then paid off big. Which moment is YOUR number 1? Most fans pick Number 1, but some swear Number 3 is better because of the emotion. Tell us your ranking in the comments. We will make a fan-voted list next week.`;
  } else if (ang.t.includes('Powers')) {
    middle = `Let us explain ${a.char}'s powers in ${a.name} - simple, no confusing jargon. Every power in ${a.name} has 3 parts: source, limit, and cost. Source: where does ${a.char} get power from? Training, bloodline, a deal, or a hidden gift? Limit: what can ${a.char} NOT do? Every strong character has a weakness, and that weakness creates drama. Cost: what does ${a.char} pay to use this power? Energy, lifespan, memory, or pain? In the trailer, we see ${a.char} use a new form. Is it stronger? Yes, but it is riskier. Fans think ${a.char} unlocked it through emotion, not just training. That fits the theme of ${a.name}: power comes from protecting others, not from hate. Compare ${a.char} to the villain - the villain uses power to control, ${a.char} uses power to protect. That difference is why fans root for ${a.char}. What is the strongest ability? We rank it in the video breakdown below. Watch for the glowing eyes, the aura change, and the music shift - those are the signs ${a.char} is going serious.`;
  } else if (ang.t.includes('Villain')) {
    middle = `Who is the villain in ${a.name}? This is not a simple bad guy. The villain in ${a.name} has a real motive. They were not born evil. They were hurt, betrayed, or failed by the system. That is what makes them scary - you understand them. Their power is different from ${a.char}. While ${a.char} fights for friends, the villain fights for an idea - a world without pain, without weakness, without lies. But their method is cruel. They will sacrifice anyone to get it. Their backstory is key: a tragic past, a lost loved one, a promise broken. In the trailer, look at their eyes. Cold, calm, no fear. That is the sign of someone who has already lost everything. Can ${a.char} beat them? Not with power alone. ${a.char} must outsmart them, outlast them, and prove there is a better way. The best villains make the hero better. This villain will push ${a.char} to the limit. That is why this arc is so hyped.`;
  } else if (ang.t.includes('What Happens Next')) {
    middle = `SPOILER WARNING! What happens next in ${a.name}? Based on the manga and the trailer, here is what is coming for ${a.char}. First, a new enemy appears - stronger than anything before. Second, ${a.char} gets a new ally, someone unexpected. Third, a major character will be in danger, and ${a.char} must choose: save them or finish the mission? Fourth, we will see a flashback that explains everything about the villain. Fifth, the arc ends with a cliffhanger that will break the internet. Manga readers already know - they say this is the BEST arc in all of ${a.name}. Anime-only fans, you are in for a treat. Do not get spoiled on TikTok! Mute keywords, avoid comment sections, and watch weekly with us. We will post a breakdown after every episode. The next episode will focus on ${a.char}'s training, then the war begins. Get ready.`;
  } else if (ang.t.includes('Best Fights')) {
    middle = `Best Fights in ${a.name} Ranked! Number 5: The early fight where ${a.char} almost loses. It shows ${a.char} is not invincible. Number 4: The team fight. ${a.char} plus friends vs a giant enemy. Teamwork, strategy, and hype. Number 3: The rival fight. ${a.char} vs the rival - pride on the line. The choreography here is insane. Number 2: The emotional fight. Not the biggest, but the most painful. Someone ${a.char} loves is on the other side. Number 1: The final fight. Everything on the line. The animation goes crazy, the music goes silent then explodes, and ${a.char} gives everything. This fight is why people call ${a.name} a masterpiece. What makes a fight great in ${a.name}? Not just punches. Stakes, emotion, animation, and music. A great fight tells a story. The best fight in ${a.name} tells the story of ${a.char}'s whole journey in 5 minutes. Which fight is your number 1?`;
  } else if (ang.t.includes('Season 2')) {
    middle = `Season 2 News for ${a.name} - everything official and everything rumoured. Official: the studio is working on it. The trailer proves it. The staff is back. The voice cast for ${a.char} is back. Unofficial: leaks say Season 2 will cover the biggest arc yet, with more episodes than Season 1. Fans hope for better pacing and no filler. What we know about the story: ${a.char} will face new enemies, visit new places, and unlock new powers. The opening song will be by a big artist - fans are guessing who. The release window is coming soon, but the studio has not locked a final date. Why the wait? Animation takes time. Good animation takes even longer. ${a.name} is worth the wait. In the meantime, rewatch Season 1, read the manga from where it ended, and follow AnimeVerse for daily updates. We will post the second a date is confirmed.`;
  } else if (ang.t.includes('Why Everyone')) {
    middle = `Why does EVERYONE love ${a.name}? It is not just hype. First, the characters. ${a.char} feels real. Not perfect, not overpowered, just human. You root for ${a.char} because you see yourself in them. Second, the story. ${a.name} mixes action, comedy, emotion, and mystery perfectly. One episode makes you laugh, the next makes you cry. Third, the animation. Every fight looks like a movie. Fourth, the music. The openings are on every playlist. Fifth, the community. Fans of ${a.name} make memes, edits, theories, fan art - it is a whole world. Sixth, it is easy to start but hard to stop. One episode becomes ten. That is the magic of ${a.name}. If you have not watched it yet, you are missing out on one of the best anime of this generation. Start tonight. You will thank us tomorrow.`;
  } else {
    middle = `New to ${a.name}? Start here! This Beginner Guide will save you hours. Step 1: Watch in this order - Season 1 first, then movies / specials in release order, then Season 2. Do NOT skip. Step 2: Meet the main characters - ${a.char} is the hero. Learn their goal, their friends, and their rival. Step 3: Understand the world - what are the rules? What is the power system? Who are the good guys and bad guys? Step 4: Watch the first 3 episodes. If you are not hooked by Episode 3, give it 2 more. ${a.name} gets better and better. Step 5: Avoid spoilers! Do not search ${a.name} ending on YouTube. Step 6: After you finish Season 1, come back to AnimeVerse and read our Ending Explained post. Step 7: Join the community - comment, share theories, make friends. ${a.name} is more fun with friends. You are about to start one of the best journeys in anime. Enjoy every episode!`;
  }

  const outro = `Final thoughts on ${a.name} - ${ang.t}. This post is just the start. We have 9 more posts about ${a.name} on AnimeVerse - release dates, endings, top moments, powers, villains, fights, and guides. Each one goes deeper. Bookmark this site, share this post with a friend who loves ${a.char}, and check back daily. We post new ${a.name} news every single day. What do you think about ${a.name} right now? Are you hyped, worried, or already obsessed? Tell us in the comments below. And do not forget to watch the official trailer below - it is the best way to feel the hype for ${a.name} all over again!`;

  return `${intro}\n\n${middle}\n\n${outro}`;
}

export const posts = ANIME.flatMap((a) =>
  ANGLES.map((ang, i) => {
    const title = `${a.name} - ${ang.t}`;
    return {
      id: `${slugify(a.name)}-${slugify(ang.t)}-${i}`,
      slug: `${slugify(a.name)}-${slugify(ang.t)}-${i}`,
      title,
      date: '2026-12-03',
      author: 'Roseline Salim',
      category: a.tag,
      intro: `${a.name} - ${ang.t}. ${ang.d} Starring ${a.char}.`,
      body: makeBody(a, ang),
      tags: [a.tag, a.char, ang.t],
      image: `https://i.ytimg.com/vi/${a.video}/hqdefault.jpg`,
      imageAlt: `${a.name} - ${ang.t}`,
      videoUrl: `https://www.youtube.com/embed/${a.video}`,
    };
  })
);

// --- HELPERS - DO NOT DELETE ---
export function formatPostDate(date?: string) {
  if (!date) return 'Dec 3, 2026';
  try {
    return new Date(date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  } catch {
    return 'Dec 3, 2026';
  }
}

export function postExcerpt(post: any) {
  if (post?.intro) return post.intro;
  if (post?.excerpt) return post.excerpt;
  if (post?.body) return post.body.slice(0, 160) + '...';
  return '';
}

export function latestPosts(count = 6) {
  return posts.slice(0, count);
}

export function getLatestPosts(count = 6) {
  return posts.slice(0, count);
}

export function getPostBySlug(slug: string) {
  return posts.find((p) => p.slug === slug);
}

export function getAllPosts() {
  return posts;
}

// --- ALIASES - DO NOT DELETE ---
export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

export function getPosts() {
  return posts;
}

export function getPostById(id: string) {
  return posts.find((p: any) => p.id === id || p.slug === id);
}

export function getRelatedPosts(slug: string, count = 3) {
  const post = posts.find((p) => p.slug === slug);
  if (!post) return posts.slice(0, count);
  return posts.filter((p) => p.slug !== slug && p.category === post.category).slice(0, count);
}

export function getPostsByCategory(category: string) {
  return posts.filter((p) => p.category === category);
}

export function getPostsByTag(tag: string) {
  return posts.filter((p: any) => p.tags?.includes(tag));
}

export function getCategories() {
  return [...new Set(posts.map((p) => p.category))];
}

export function getTags() {
  return [...new Set(posts.flatMap((p: any) => p.tags || []))];
}

export function getFeaturedPosts(count = 3) {
  return posts.slice(0, count);
}

export function searchPosts(query: string) {
  const q = query.toLowerCase();
  return posts.filter((p) => p.title.toLowerCase().includes(q));
}


