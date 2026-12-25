import {useState} from 'react';
import livre from './data/livre.json';
import Hero from './components/Hero';
import Bloc from './components/Bloc';
import BlurText from './reactbits/BlurText';

const f = import.meta.glob('./data/chapitre*/*.json', {eager:true, import:'default'});

export default function App(){
  const [id,setId] = useState(1);
  const [onglet,setOnglet] = useState('exercices');
  const [q,setQ] = useState('');
  const blocs = f[`./data/chapitre${id}/${onglet}.json`];
  const titre = livre.sommaire[id-1].titre;
  return <>
    <Hero titre={livre.titre} auteur={livre.auteur}/>
    <div className="page">
      <nav>{livre.sommaire.map(c =>
        <button key={c.id} aria-current={c.id===id} onClick={()=>setId(c.id)}><b>{c.id}</b><span>{c.titre}</span></button>)}
      </nav>
      <main>
        <BlurText key={id} text={titre} delay={80} animateBy="words" className="titre"/>
        <div className="barre">
          {['cours','exercices'].map(o=><button key={o} aria-pressed={o===onglet} onClick={()=>setOnglet(o)}>{o}</button>)}
          <input type="search" aria-label="Chercher" placeholder="Chercher…" value={q} onChange={e=>setQ(e.target.value)}/>
        </div>
        {blocs.filter(b=>JSON.stringify([b.titre,b.texte]).toLowerCase().includes(q.toLowerCase()))
          .map(b=><Bloc key={id+onglet+b.titre} bloc={b}/>)}
        {!blocs.length && <p>Contenu pas encore saisi. Ajoutez-le dans src/data/chapitre{id}/{onglet}.json</p>}
      </main>
    </div>
  </>;
}
