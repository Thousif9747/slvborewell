import Link from 'next/link';
import Image from 'next/image';
import {notFound} from 'next/navigation';
import {MapPin, MessageCircle, ArrowUpRight, Phone, Check} from 'lucide-react';
import {locations} from '@/data/locations';
import {whatsapp, business, services} from '@/data/business';

export function generateStaticParams() {
  return locations.map(l => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const l = locations.find(l => l.slug === slug);
  return {
    title: 'Borewell Drilling Services in ' + (l?.name || 'Bengaluru'),
    description: 'Robotic and hydraulic borewell drilling services in ' + l?.name + '. Contact SLV Borewells for a cost estimate.',
    alternates: { canonical: '/locations/' + slug },
    robots: { index: false, follow: true }
  }
}

export default async function LocationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const l = locations.find(l => l.slug === slug);
  if (!l) notFound();
  
  const nearPhrases = ['near me', 'near you', 'near by'];
  const nearText = nearPhrases[locations.findIndex(li => li.slug === l.slug) % 3];
  
  const name = l.name === 'Bengaluru' ? 'Bangalore' : l.name;
  
  return (
    <main>
      <section className="location-intro wrap">
        <div className="location-copy">
          <div className="breadcrumb">
            <Link href="/">Home</Link> / <Link href="/locations">Service areas</Link> / {l.name}
          </div>
          <span className="eyebrow">
            <MapPin size={14} /> SERVING {l.name.toUpperCase()}
          </span>
          <h1>Borewell drilling &amp;<br/>
            <em>borewell drilling service</em><br/>
            in {name}, {nearText}.
          </h1>
          <p className="location-slogan">
            We offer the best borewell drilling service at low cost with robotic borewell drilling technology and hydraulic borewell drilling services {nearText} in {name}.
          </p>
        </div>
      </section>
      
      <section className="section navy">
        <div className="wrap">
          <span className="eyebrow">COMPLETE BOREWELL SUPPORT</span>
          <h2>From the first survey<br/>to the finishing details.</h2>
          <div className="location-services">
            {services.map((s, i) => (
              <Link href={'/services/' + s.slug} key={s.slug}>
                <span>0{i + 1}</span>
                <h3>{s.title}</h3>
                <ArrowUpRight size={20} />
              </Link>
            ))}
          </div>
        </div>
      </section>
      
      <section className="section wrap location-closing">
        <span className="eyebrow">LET’S DISCUSS YOUR SITE</span>
        <h2>Looking for borewell drilling<br/>in {l.name}?</h2>
        <p>Speak directly with Sri Venkateshwara Borewells about your property, access and drilling requirements.</p>
        <a className="button primary" href={whatsapp('Please provide a borewell drilling estimate in ' + l.name + '.')}>
          Get your estimate on WhatsApp <ArrowUpRight size={18} />
        </a>
        <Link className="text-link" href="/locations">Explore other service areas →</Link>
      </section>
    </main>
  );
}