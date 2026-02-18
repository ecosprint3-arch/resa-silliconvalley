
import React, { useState } from 'react';
import { 
  Terminal, 
  History, 
  Cpu, 
  Globe, 
  ShieldAlert, 
  Code2, 
  ArrowDown, 
  Menu, 
  X,
  Database,
  Link as LinkIcon
} from 'lucide-react';

// --- Types ---
interface GlossaryItem {
  term: string;
  definition: string;
}

// --- Data ---
const GLOSSARY: GlossaryItem[] = [
  { term: "Mark Zuckerberg", definition: "Cofondatore e CEO di Meta (precedentemente Facebook); è la figura simbolo dei social media moderni e del passaggio verso il metaverso." },
  { term: "Mark Lemley", definition: "Prestigioso accademico e avvocato statunitense, professore a Stanford ed esperto mondiale di diritto della proprietà intellettuale e tecnologia." },
  { term: "Tim Cook", definition: "Amministratore delegato di Apple dal 2011; ha guidato l'azienda dopo Steve Jobs, focalizzandosi su efficienza operativa, privacy degli utenti e servizi." },
  { term: "Mitch Kapor", definition: "Fondatore di Lotus Development (creatore del software Lotus 1-2-3) e cofondatore della Electronic Frontier Foundation, organizzazione che difende i diritti civili nel mondo digitale." },
  { term: "Macintosh", definition: "Il computer lanciato da Apple nel 1984 che ha reso popolare l'interfaccia grafica a icone e l'uso del mouse, cambiando per sempre il personal computing." },
  { term: "Silicon Valley", definition: "La regione della baia di San Francisco, in California, divenuta il centro mondiale dell'innovazione tecnologica e del venture capital." },
  { term: "Bankman-Fried (Sam)", definition: "Fondatore dell'exchange di criptovalute FTX, condannato per una massiccia frode finanziaria dopo il clamoroso crollo della sua società nel 2022." },
  { term: "Gary Gensler", definition: "Presidente della SEC (Securities and Exchange Commission) statunitense, noto per la sua posizione rigida e per i tentativi di regolamentare il mercato delle criptovalute come titoli finanziari." }
];

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  
  const navItems = [
    { label: "Inizio", href: "#hero" },
    { label: "La Svolta", href: "#svolta" },
    { label: "Il Passato", href: "#passato" },
    { label: "Amministrazione Biden", href: "#biden" },
    { label: "Glossario", href: "#glossario" }
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 glass border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Terminal className="text-blue-400" size={24} />
          <span className="font-bold text-sm uppercase tracking-widest mono">Silicon Surrender</span>
        </div>
        
        {/* Desktop Nav */}
        <div className="hidden md:flex gap-8">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="text-sm font-medium hover:text-blue-400 transition-colors">
              {item.label}
            </a>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden glass border-t border-white/10 p-4 flex flex-col gap-4 animate-in slide-in-from-top duration-300">
          {navItems.map((item) => (
            <a 
              key={item.href} 
              href={item.href} 
              onClick={() => setIsOpen(false)}
              className="text-lg font-medium p-2 hover:bg-white/5 rounded-lg"
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

const SectionHeader = ({ title, subtitle, icon: Icon }: { title: string, subtitle?: string, icon: any }) => (
  <div className="mb-12">
    <div className="flex items-center gap-3 text-blue-400 mb-2">
      <Icon size={28} />
      <span className="text-xs font-bold uppercase tracking-[0.2em] mono">Dossier Informativo</span>
    </div>
    <h2 className="text-4xl md:text-5xl font-extrabold mb-4">{title}</h2>
    {subtitle && <p className="text-slate-400 text-lg max-w-2xl">{subtitle}</p>}
    <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mt-6"></div>
  </div>
);

const App: React.FC = () => {
  return (
    <div className="bg-slate-950 overflow-x-hidden">
      <Navbar />

      {/* HERO SECTION - Slide 1 */}
      <section id="hero" className="relative flex flex-col justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1544197150-b99a580bb7a8?q=80&w=1920&auto=format&fit=crop" 
            className="w-full h-full object-cover opacity-20 grayscale" 
            alt="Silicon Valley Circuitry Background"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 w-full">
          <div className="flex flex-col items-start gap-6 max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass border-white/10 text-xs font-bold text-blue-400 tracking-wider mono animate-pulse">
              <Code2 size={14} /> SYSTEM STATUS: OPERATIONAL
            </div>
            <h1 className="text-6xl md:text-8xl font-black leading-tight">
              La resa della <br />
              <span className="gradient-text">Silicon Valley</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-400 font-light leading-relaxed">
              Un'indagine sul tramonto dell'utopia tecnologica e l'ascesa del pragmatismo politico.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center gap-6">
              <div className="flex flex-col">
                <span className="text-xs text-slate-500 uppercase tracking-widest mono">Ricerca di</span>
                <span className="text-lg font-bold">Ido Natan, Scozzari Francesco</span>
              </div>
            </div>
          </div>
          
          <a href="#svolta" className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-500 hover:text-white transition-colors">
            <span className="text-xs uppercase tracking-tighter mono">Scorri per indagare</span>
            <ArrowDown className="animate-bounce" size={20} />
          </a>
        </div>
      </section>

      {/* LA SVOLTA - Slides 3 & 4 */}
      <section id="svolta" className="bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7">
            <SectionHeader 
              title="La svolta della Silicon Valley" 
              icon={ShieldAlert} 
            />
            <div className="space-y-6 text-slate-300 text-lg leading-relaxed">
              <p className="p-6 glass rounded-2xl border-l-4 border-blue-500">
                Nella Silicon Valley del 2025, l'ambiente tecnologico, storicamente apolitico e liberale, è stato minacciato dall'ascesa di un'amministrazione Trump vendicativa e da un cambiamento ideologico in figure di spicco come Mark Zuckerberg, che abbraccia una retorica di mascolinità tossica e legami con l'estrema destra.
              </p>
              <p>
                Di fronte a questo clima, l'élite tecnologica pubblicamente si piega o corteggia il potere per paura di ritorsioni economiche, mentre casi isolati di resistenza — come l'avvocato Mark Lemley, che ha rifiutato Meta come cliente — rimangono eccezioni emarginate in un panorama dominato dal calcolo e dalla paura.
              </p>
              <div className="pt-8 border-t border-white/5 space-y-4">
                <p className="text-slate-400 italic">
                  Com'è potuto accadere che figure come Jeff Bezos o Tim Cook abbiano rinunciato alla loro missione di progresso sociale e di verità per un puro calcolo di sopravvivenza aziendale?
                </p>
                <p>
                  Questo voltafaccia è reso possibile anche dalla fine dell'era in cui i dipendenti potevano tenere in riga i dirigenti, dopo i massicci licenziamenti voluti da Elon Musk.
                </p>
                <p className="font-semibold text-white">
                  Un'alleanza senza precedenti tra l'oligarchia che controlla il flusso dell'informazione e il potere politico ha cancellato l'eredità ribelle ed egualitaria della cultura tech delle origini.
                </p>
              </div>
            </div>
          </div>
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="glass rounded-3xl overflow-hidden aspect-[4/3] relative group">
              <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Modern Tech Corporate Building" />
              <div className="absolute inset-0 bg-slate-950/20 group-hover:bg-transparent transition-colors"></div>
            </div>
            <div className="p-8 glass rounded-3xl border-t border-white/10 flex flex-col gap-4">
              <div className="flex items-center gap-3 text-purple-400">
                <Database size={24} />
                <h3 className="font-bold text-xl uppercase tracking-tight">Oligarchia e Potere</h3>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed">
                Il mondo che un tempo l'autore ammirava — scoperto negli anni '80 come erede nerd dell'attivismo degli anni '60 — gli risulta ora improvvisamente estraneo e sconosciuto.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* IL PASSATO - Slides 5 & 6 */}
      <section id="passato" className="bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeader 
            title="Il passato apolitico" 
            icon={History} 
            subtitle="Dall'utopia libertaria alla realtà fisica delle piattaforme."
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1 glass p-8 md:p-12 rounded-[2rem] border-white/5 shadow-2xl">
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center text-blue-400">01</div>
                L'Era dei Pionieri
              </h3>
              <p className="text-slate-300 leading-relaxed mb-6">
                Agli inizi degli anni '80, i pionieri della tecnologia (come i fondatori di Apple, Microsoft e i primi hacker) erano ribelli controculturali che vedevano nel personal computer un'arma anti-establishment per democratizzare il potere.
              </p>
              <p className="text-slate-300 leading-relaxed italic border-l-2 border-slate-700 pl-6 mb-8">
                "Figure come Mitch Kapor mettevano le persone prima dei profitti, e lo spot del Macintosh del 1984 simboleggiava la rottura contro l'autorità."
              </p>
              <div className="flex gap-4">
                <div className="px-4 py-2 bg-blue-500/10 rounded-full border border-blue-500/20 text-blue-400 text-xs font-bold uppercase mono tracking-wider">Libertà Assoluta</div>
                <div className="px-4 py-2 bg-purple-500/10 rounded-full border border-purple-500/20 text-purple-400 text-xs font-bold uppercase mono tracking-wider">Cyberspazio</div>
              </div>
            </div>
            <div className="order-1 md:order-2">
              <div className="relative group">
                <div className="absolute -inset-4 bg-blue-500/10 blur-3xl group-hover:bg-blue-500/20 transition-all"></div>
                <img 
                  src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1000&auto=format&fit=crop" 
                  className="relative rounded-[2rem] shadow-2xl grayscale hover:grayscale-0 transition-all duration-500" 
                  alt="Vintage Retro Computer Technology"
                />
              </div>
            </div>
          </div>

          <div className="mt-24 p-8 glass rounded-3xl border border-white/5">
            <div className="max-w-4xl mx-auto text-center space-y-6">
              <h3 className="text-2xl font-bold">La Materializzazione del Software</h3>
              <p className="text-slate-400 leading-relaxed">
                Il software era un'entità astratta che permetteva ai leader tech di restare distanti dalla politica. Ma quando le app hanno cominciato a "materializzarsi" fisicamente (come Uber e Airbnb), hanno sconvolto interi settori, distrutto attività tradizionali e scatenato la rabbia della gente e dei politici locali.
              </p>
              <p className="text-blue-400 font-semibold italic">
                La Silicon Valley si è così resa conto di non poter più ignorare la politica, perché la politica aveva iniziato a interessarsi a lei.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* AMMINISTRAZIONE BIDEN - Slides 7 & 8 */}
      <section id="biden" className="bg-slate-950">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeader 
            title="Scontro con l’amministrazione Biden" 
            icon={Globe} 
          />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div className="space-y-8">
              <p className="text-lg text-slate-300">
                Un altro grande fattore che ha spinto la Valley verso Trump è stata l'amministrazione Biden. Figure come Lina Khan della FTC, con le loro aggressive cause antitrust contro i big tech, sono percepite come una minaccia esistenziale.
              </p>
              
              <div className="space-y-6">
                <div className="p-6 glass rounded-2xl border border-white/5 hover:border-red-500/30 transition-all">
                  <h4 className="font-bold text-xl mb-3 flex items-center gap-2 text-red-400">
                    <ShieldAlert size={20} /> Il Caso Elon Musk
                  </h4>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    L'esclusione di Elon Musk da un summit sui veicoli elettrici da parte della Casa Bianca nel 2021 viene presentata come un errore simbolico e strategico. Musk è diventato favorevole alla destra radicale, usando X per amplificare tali posizioni e donare centinaia di milioni a Trump.
                  </p>
                </div>
                
                <div className="p-6 glass rounded-2xl border border-white/5 hover:border-blue-400/30 transition-all">
                  <h4 className="font-bold text-xl mb-3 flex items-center gap-2 text-blue-400">
                    <Cpu size={20} /> Settori Strategici
                  </h4>
                  <ul className="space-y-4 text-sm text-slate-400">
                    <li className="flex gap-4">
                      <div className="font-bold text-white mono whitespace-nowrap">CRIPTO:</div>
                      <div>Lo scandalo Bankman-Fried ha spinto regolatori come Gary Gensler a una "reazione eccessiva". Trump ha promesso di licenziare Gensler e fare degli USA la "capitale crypto del pianeta".</div>
                    </li>
                    <li className="flex gap-4">
                      <div className="font-bold text-white mono whitespace-nowrap">AI:</div>
                      <div>Le aziende hanno percepito l'amministrazione Biden come un ostacolo, avendo bisogno di leggi meno restrittive. Trump si è presentato come l'unico disposto ad "assecondarle".</div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-center">
               <div className="relative group max-w-md w-full">
                  <div className="absolute -inset-1 bg-gradient-to-r from-red-600 to-blue-600 rounded-3xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
                  <div className="relative aspect-[3/4] rounded-3xl overflow-hidden glass border-white/10">
                    <img 
                      src="https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?q=80&w=800&auto=format&fit=crop" 
                      className="w-full h-full object-cover opacity-60 grayscale" 
                      alt="U.S. Capitol Building in Dark Contrast" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 flex flex-col justify-end p-8">
                      <h4 className="text-2xl font-bold mb-4">L'Impatto delle Regolamentazioni</h4>
                      <p className="text-slate-400 text-sm leading-relaxed">
                        Le politiche antitrust e la pressione della SEC hanno incrinato il rapporto tra Washington e i giganti tecnologici, alimentando il desiderio di un cambiamento politico radicale.
                      </p>
                    </div>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* GLOSSARIO - Slide 9 */}
      <section id="glossario" className="bg-slate-900">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeader 
            title="Glossario" 
            icon={LinkIcon} 
            subtitle="Termini e figure chiave per comprendere la trasformazione."
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {GLOSSARY.map((item, idx) => (
              <div key={idx} className="group p-6 glass rounded-2xl border-white/5 hover:bg-white/5 hover:border-blue-500/50 transition-all flex flex-col gap-3">
                <div className="flex justify-between items-start">
                  <h4 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors">{item.term}</h4>
                  <div className="w-6 h-6 rounded bg-slate-800 text-[10px] flex items-center justify-center mono font-bold text-slate-500">{idx + 1}</div>
                </div>
                <p className="text-sm text-slate-400 leading-relaxed font-light">
                  {item.definition}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-20 bg-slate-950 border-t border-white/5 text-center">
        <div className="max-w-4xl mx-auto px-4 flex flex-col items-center gap-8">
          <div className="flex items-center gap-2">
            <Terminal className="text-blue-400" size={32} />
            <span className="font-bold text-xl uppercase tracking-widest mono">Silicon Valley Resignation</span>
          </div>
          <p className="text-slate-500 max-w-lg mx-auto">
            Analisi accademica sulle dinamiche di potere nel settore tecnologico globale.
          </p>
          <div className="flex gap-4 opacity-50">
            <div className="w-8 h-[1px] bg-slate-600"></div>
            <span className="text-xs uppercase mono">Ido Natan & Scozzari Francesco © 2025</span>
            <div className="w-8 h-[1px] bg-slate-600"></div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
