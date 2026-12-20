import Link from "next/link";
const links = [
 {label:"Home",href:"/"},{label:"Catalogue",href:"/catalogue"},
 {label:"Washing machines",href:"/bosch/washing-machines-bhubaneswar"},
 {label:"Refrigerators",href:"/bosch/refrigerators-bhubaneswar"},
 {label:"Chimneys",href:"/bosch/chimneys-bhubaneswar"},
 {label:"Gas hobs",href:"/bosch/gas-hobs-bhubaneswar"},
 {label:"Guides & advice",href:"/blog"},{label:"About Rajlaxmi",href:"/#about"},
 {label:"Visit & enquire",href:"/#contact"}
];
export default function SiteHeader(){return <div className="global-site-header">
 <div className="global-header-top"><Link href="/" className="global-top-brand">RAJLAXMI ENTERPRISES</Link><Link href="/#contact" className="global-top-location">Bhubaneswar &amp; Cuttack <span aria-hidden="true">↗</span></Link></div>
 <div className="global-header-main"><div className="global-brand-lockup">
 <Link className="global-rajlaxmi" href="/" aria-label="Rajlaxmi Enterprises home"><span>rajlaxmi<span className="global-red-dot">.</span></span><small>ENTERPRISES</small></Link>
 <span className="global-brand-divider" aria-hidden="true"/>
 <a className="global-bosch" href="https://www.bosch-home.in/" target="_blank" rel="noreferrer" aria-label="Bosch Home Appliances"><img src="/bosch-logo.svg" alt="Bosch"/><small>HOME APPLIANCES</small></a>
 </div><details className="global-menu"><summary>Menu <span aria-hidden="true">⌄</span></summary><nav aria-label="Site navigation">{links.map(link=><Link href={link.href} key={link.href}>{link.label}</Link>)}</nav></details></div>
 </div>}
