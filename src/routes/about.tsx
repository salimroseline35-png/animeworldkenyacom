import { createFileRoute } from '@tanstack/react-router'
export const Route = createFileRoute('/about')({ component: About })
function About() {
  return <div style={{padding:24, maxWidth:800, margin:'0 auto', color:'white'}}><h1>About Anime World Kenya</h1><p>Anime World Kenya is an anime blog made in Kenya for anime fans in Kenya and Africa. We write Top 5 lists, reviews and news about anime like Naruto, One Piece, Demon Slayer and Jujutsu Kaisen. Our goal is to build a community for fans to discover new anime and share their love for anime.</p><p>Contact: salimroseline35@gmail.com</p></div>
}
