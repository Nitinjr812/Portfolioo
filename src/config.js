const e = import.meta.env
export const site = {
  name: 'Nitin Kumar Lakhwani', url: 'https://nitinkumar.dev',
  email: e.VITE_EMAIL || '', linkedin: e.VITE_LINKEDIN || '', github: e.VITE_GITHUB || '',
  whatsapp: e.VITE_WHATSAPP || '', resume: e.VITE_RESUME_URL || '',
  formEndpoint: e.VITE_FORM_ENDPOINT || '', formKey: e.VITE_WEB3FORMS_KEY || '',
}
// image: drop a real screenshot into /public/projects/ (webp). If missing, a typographic cover shows.
export const projects = [
  { n: '01', title: 'Asrani Interiors', cat: 'Interior Design / Business Website', url: 'https://asraniinteriors.com', image: '/projects/asrani.webp',
    desc: 'A premium digital showroom for an interior design business, built around imagery, rhythm and motion.',
    stack: ['React', 'Tailwind CSS', 'GSAP'], points: ['Editorial, image-led layout', 'Scroll-driven GSAP transitions', 'Responsive across phone to desktop'] },
  { n: '02', title: 'Draft Bill', cat: 'SaaS / Business Management', url: 'https://firstbilling.vercel.app', image: '/projects/draftbill.webp',
    desc: 'A business management tool covering billing, inventory, customer management and everyday workflows.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB'], points: ['Billing and invoicing', 'Inventory tracking', 'Customer management'] },
  { n: '03', title: 'FreshCart', cat: 'E-commerce Frontend', url: '', image: '/projects/freshcart.webp',
    desc: 'A modern e-commerce storefront frontend focused on a clean shopping flow.',
    stack: ['React', 'Tailwind CSS'], points: ['Product browsing UI', 'Responsive storefront layout'] },
  { n: '04', title: 'Waslerrfields', cat: 'Web Experience', url: '', image: '/projects/waslerrfields.webp',
    desc: 'A web experience built with React and Tailwind CSS.',
    stack: ['React', 'Tailwind CSS'], points: ['Component-driven build', 'Responsive layout'] },
]
export const services = [
  ['Website Development', 'Business websites, landing pages and premium corporate websites, designed to be fast, accessible and unmistakably yours.'],
  ['Full Stack Web Applications', 'Custom MERN applications, dashboards and management systems with clean APIs and sensible data models.'],
  ['E-commerce Development', 'Modern online stores and shopping experiences, from catalogue and cart to a checkout that stays out of the way.'],
  ['SaaS Product Development', 'Scalable business tools, admin panels and subscription-based platforms, built to grow with your users.'],
  ['Website Redesign & Optimization', 'Transform outdated websites into modern, high-performing digital experiences with better structure, speed and polish.'],
]
export const skills = {
  Frontend: ['React', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS'],
  Backend: ['Node.js', 'Express.js', 'REST APIs'],
  Database: ['MongoDB'],
  Tools: ['Git', 'GitHub', 'Vite', 'Postman', 'GSAP'],
}
