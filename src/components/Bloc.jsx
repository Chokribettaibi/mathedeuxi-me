import SpotlightCard from '../reactbits/SpotlightCard';
import Graph from './Graph';

export default function Bloc({bloc}){
  return <SpotlightCard className="carte" spotlightColor="rgba(124,120,255,.22)">
    <h3>{bloc.titre}</h3>
    {bloc.texte?.map((t,i)=><p key={i}>{t}</p>)}
    {bloc.graph && [bloc.graph].flat().map((g,i)=><Graph key={i} {...g}/>)}
  </SpotlightCard>;
}
