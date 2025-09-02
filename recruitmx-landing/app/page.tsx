'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, ArrowRight, Shield, Clock, MessageSquareMore, Search, Sparkles, Calendar, Zap, Globe } from "lucide-react";

export default function Page() {
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, notes }),
      });
      const data = await res.json();
      if (res.ok) {
        setMessage('¡Gracias! Te avisaremos al lanzar.');
        setEmail('');
        setNotes('');
      } else {
        setMessage(data.error || 'Ocurrió un error. Inténtalo de nuevo.');
      }
    } catch (err) {
      setMessage('Ocurrió un error de red.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Nav */}
      <header className="sticky top-0 z-40 backdrop-blur bg-white/70 border-b">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-2xl bg-black text-white grid place-items-center font-bold">R</div>
            <span className="font-semibold tracking-tight">Recruit<span className="text-black">MX</span></span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#features" className="hover:text-black">Características</a>
            <a href="#pricing" className="hover:text-black">Precios</a>
            <a href="#faq" className="hover:text-black">FAQ</a>
          </nav>
          <div className="flex items-center gap-2">
            <button className="hidden sm:inline-flex rounded-2xl px-3 py-2 hover:bg-gray-100">Entrar</button>
            <a href={process.env.NEXT_PUBLIC_STRIPE_STARTER_URL || '#'} className="rounded-2xl bg-black text-white px-4 py-2">Prueba gratis</a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 grid md:grid-cols-2 gap-12 items-center">
          <motion.div initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} transition={{duration:0.5}}>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-tight">
              Tu copiloto de reclutamiento en México
            </h1>
            <p className="mt-4 text-lg text-gray-600">
              Screening en WhatsApp, parsing de CVs, creación de vacantes y agendado automático. Todo en español e inglés. Reduce el <em>time-to-hire</em> hasta un 60%.
            </p>
            <div className="mt-6 flex gap-3">
              <a href={process.env.NEXT_PUBLIC_DEMO_URL || '#'} className="rounded-2xl bg-black text-white px-5 py-3 inline-flex items-center">Empieza ahora <ArrowRight className="ml-2 h-4 w-4"/></a>
              <a href={process.env.NEXT_PUBLIC_DEMO_URL || '#'} className="rounded-2xl border px-5 py-3 inline-flex items-center">Ver demo</a>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-4 text-sm text-gray-600">
              <div className="flex items-center gap-2"><Check className="h-4 w-4"/>Integración WhatsApp</div>
              <div className="flex items-center gap-2"><Check className="h-4 w-4"/>IA bilingüe (ES/EN)</div>
              <div className="flex items-center gap-2"><Check className="h-4 w-4"/>Agenda con Google/Outlook</div>
              <div className="flex items-center gap-2"><Check className="h-4 w-4"/>Cumplimiento LFPDPPP</div>
            </div>
          </motion.div>
          <motion.div initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} transition={{duration:0.6}}>
            <div className="rounded-2xl shadow-xl border">
              <div className="p-5 border-b">
                <h2 className="text-lg font-semibold">Únete a la lista de espera</h2>
              </div>
              <div className="p-5">
                <p className="text-sm text-gray-600 mb-4">Obtén 30 días gratis al lanzamiento.</p>
                <form onSubmit={onSubmit} className="space-y-3">
                  <input type="email" required placeholder="tu@empresa.com" value={email} onChange={(e)=>setEmail(e.target.value)} className="w-full border rounded-xl px-3 py-2" />
                  <textarea placeholder="¿Qué perfiles contratas? (opcional)" value={notes} onChange={(e)=>setNotes(e.target.value)} className="w-full border rounded-xl px-3 py-2 h-24" />
                  <button disabled={loading} type="submit" className="w-full rounded-2xl bg-black text-white px-4 py-2">{loading ? 'Enviando...' : 'Apuntarme'}</button>
                </form>
                {message && <p className="text-sm mt-3">{message}</p>}
                <p className="text-xs text-gray-500 mt-3 flex items-center gap-1"><Shield className="h-3 w-3"/> Respetamos tu privacidad.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Value bar */}
      <section className="py-6 border-y bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-2 sm:grid-cols-4 gap-6 text-sm">
          <div className="flex items-center gap-2"><Zap className="h-4 w-4"/> 10x candidatos filtrados</div>
          <div className="flex items-center gap-2"><Clock className="h-4 w-4"/> 60% menos tiempo</div>
          <div className="flex items-center gap-2"><Globe className="h-4 w-4"/> Español / Inglés</div>
          <div className="flex items-center gap-2"><Shield className="h-4 w-4"/> Datos seguros</div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight">Todo lo que necesitas para contratar rápido</h2>
          <p className="mt-2 text-gray-600">Automatiza desde la publicación hasta la entrevista.</p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <Feature icon={<Sparkles className="h-5 w-5"/>} title="Vacantes con IA" desc="Convierte un JD en una publicación atractiva en segundos."/>
            <Feature icon={<Search className="h-5 w-5"/>} title="Sourcing inteligente" desc="Extrae y puntúa CVs automáticamente (PDF/LinkedIn)."/>
            <Feature icon={<MessageSquareMore className="h-5 w-5"/>} title="Screening por WhatsApp" desc="Chatbot bilingüe que filtra y agenda entrevistas."/>
            <Feature icon={<Calendar className="h-5 w-5"/>} title="Agenda automática" desc="Sincroniza con Google/Outlook y evita choques."/>
            <Feature icon={<Shield className="h-5 w-5"/>} title="Cumplimiento" desc="Consentimiento y políticas de privacidad LFPDPPP."/>
            <Feature icon={<Zap className="h-5 w-5"/>} title="API / Integraciones" desc="Webhook, OCCMundial*, LinkedIn* (*próximamente)."/>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight">Precios simples</h2>
          <p className="mt-2 text-gray-600">Lanza hoy y paga sólo por lo que usas.</p>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <PriceCard title="Starter" price="$999 MXN" note="/mes" features={["1 puesto activo","200 chats WhatsApp","Parsing básico de CVs","Calendario 1 usuario"]} cta="Probar" url={process.env.NEXT_PUBLIC_STRIPE_STARTER_URL || '#'} />
            <PriceCard title="Growth" price="$2,999 MXN" note="/mes" features={["5 puestos activos","1,000 chats WhatsApp","Scoring IA + match","Calendario 3 usuarios","Embudo y analytics"]} cta="Comenzar" url={process.env.NEXT_PUBLIC_STRIPE_GROWTH_URL || '#'} highlighted />
            <PriceCard title="Pro" price="$6,999 MXN" note="/mes" features={["Puestos ilimitados","5,000 chats WhatsApp","API y webhooks","SSO & roles","Soporte prioritario"]} cta="Hablar con ventas" url={process.env.NEXT_PUBLIC_STRIPE_PRO_URL || '#'} />
          </div>
          <p className="text-xs text-gray-500 mt-4">*Precios de lanzamiento. Facturación anual con 2 meses gratis.</p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h3 className="text-2xl font-bold">¿Listo para contratar 60% más rápido?</h3>
          <p className="mt-2 text-gray-600">Empieza con una prueba gratuita de 14 días. Sin tarjeta.</p>
          <div className="mt-6 flex items-center justify-center gap-3">
            <a href={process.env.NEXT_PUBLIC_STRIPE_STARTER_URL || '#'} className="rounded-2xl bg-black text-white px-5 py-3">Crear cuenta</a>
            <a href={process.env.NEXT_PUBLIC_DEMO_URL || '#'} className="rounded-2xl border px-5 py-3">Agendar demo</a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 bg-gray-50">
        <div className="mx-auto max-w-5xl px-4">
          <h3 className="text-2xl font-bold">Preguntas frecuentes</h3>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <Faq q="¿Cómo funciona el screening por WhatsApp?" a="Enviamos un enlace a los candidatos; un bot bilingüe hace preguntas, califica respuestas y agenda entrevistas si cumplen criterios."/>
            <Faq q="¿Puedo usarlo en inglés y español?" a="Sí. Toda la experiencia de candidatos y reclutadores es bilingüe."/>
            <Faq q="¿Dónde se almacenan los datos?" a="En servidores cifrados con backups y controles de acceso. Cumplimos LFPDPPP y ofrecemos acuerdo de tratamiento de datos."/>
            <Faq q="¿Se integra con mi calendario y correo?" a="Sí, con Google/Outlook para agendado y recordatorios."/>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 border-t">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-sm text-gray-600 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} RecruitMX. Todos los derechos reservados.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-black">Privacidad</a>
            <a href="#" className="hover:text-black">Términos</a>
            <a href="#" className="hover:text-black">Contacto</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function Feature({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div className="rounded-2xl border">
      <div className="flex items-center gap-3 p-4 border-b">
        <div className="h-9 w-9 rounded-xl bg-gray-100 grid place-items-center">{icon}</div>
        <h4 className="font-semibold">{title}</h4>
      </div>
      <div className="p-4 text-sm text-gray-600">{desc}</div>
    </div>
  );
}

function PriceCard({ title, price, note, features, highlighted, cta, url }:{ title:string; price:string; note:string; features:string[]; highlighted?:boolean; cta:string; url:string }){
  return (
    <div className={`rounded-2xl border relative ${highlighted ? 'border-black shadow-xl' : ''}`}>
      {highlighted && <span className="absolute -top-3 left-1/2 -translate-x-1/2 text-xs bg-black text-white px-2 py-0.5 rounded-full">Más popular</span>}
      <div className="p-5 border-b">
        <h4 className="font-semibold">{title}</h4>
      </div>
      <div className="p-5">
        <div className="flex items-baseline gap-1">
          <span className="text-3xl font-bold">{price}</span>
          <span className="text-gray-500">{note}</span>
        </div>
        <ul className="mt-4 space-y-2 text-sm text-gray-700">
          {features.map((f,i)=>(<li key={i} className="flex items-start gap-2"><Check className="h-4 w-4 mt-0.5"/>{f}</li>))}
        </ul>
        <a href={url} className="block text-center w-full mt-6 rounded-2xl bg-black text-white px-4 py-2">{cta}</a>
      </div>
    </div>
  );
}

function Faq({ q, a }: { q: string; a: string }) {
  return (
    <div className="p-5 rounded-2xl border bg-white">
      <h4 className="font-semibold">{q}</h4>
      <p className="text-sm text-gray-600 mt-2">{a}</p>
    </div>
  );
}
