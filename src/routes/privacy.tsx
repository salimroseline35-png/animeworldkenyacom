import { createFileRoute } from '@tanstack/react-router'
export const Route = createFileRoute('/privacy')({ component: Privacy })
function Privacy() {
  return <div style={{padding:24, maxWidth:800, margin:'0 auto', color:'white'}}><h1>Privacy Policy</h1><p>Last updated: November 2026</p><p>Anime World Kenya uses Google AdSense and Google Analytics which may use cookies to show ads and measure traffic. We do not collect personal data directly. If you want any data removed, contact us at salimroseline35@gmail.com</p></div>
}
