import { createFileRoute } from '@tanstack/react-router'
export const Route = createFileRoute('/contact')({ component: Contact })
function Contact() {
  return <div style={{padding:24, maxWidth:800, margin:'0 auto', color:'white'}}><h1>Contact Us</h1><p>Have a suggestion, correction or business enquiry? Contact us!</p><p>Email: salimroseline35@gmail.com</p><p>We reply within 48 hours.</p></div>
}
