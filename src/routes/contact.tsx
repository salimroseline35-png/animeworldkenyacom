import { createFileRoute } from '@tanstack/react-router'
export const Route = createFileRoute('/contact')({ head: () => ({ meta: [{ title: "Contact — Anime World Kenya" }, { name: "description", content: "Contact Anime World Kenya with suggestions, corrections and business enquiries." }, { property: "og:title", content: "Contact — Anime World Kenya" }, { property: "og:description", content: "Contact Anime World Kenya with suggestions, corrections and business enquiries." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }), component: Contact })
function Contact() {
  return <div style={{padding:24, maxWidth:800, margin:'0 auto', color:'white'}}><h1>Contact Us</h1><p>Have a suggestion, correction or business enquiry? Contact us!</p><p>Email: salimroseline35@gmail.com</p><p>We reply within 48 hours.</p></div>
}
