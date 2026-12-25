import {useEffect,useId} from 'react';
import JXG from 'jsxgraph';

// Dessine une figure décrite en JSON : points, segments, polygones, demi-cercles
export default function Graph({bbox, points={}, segments=[], polygones=[], demiCercles=[]}){
  const id = 'jxg' + useId().replace(/:/g,'');
  useEffect(()=>{
    const b = JXG.JSXGraph.initBoard(id,{boundingbox:bbox, keepaspectratio:true, axis:false, showCopyright:false, showNavigation:false});
    const P = {};
    for (const [nom,[x,y]] of Object.entries(points))
      P[nom] = b.create('point',[x,y],{name:nom, fixed:true, size:2, color:'#c2185b'});
    polygones.forEach(s => b.create('polygon', s.map(n=>P[n]), {fillColor:'#00a6d6', fillOpacity:.35, vertices:{visible:true}}));
    segments.forEach(([a,c]) => b.create('segment',[P[a],P[c]],{strokeColor:'#1b2a5b', fixed:true}));
    demiCercles.forEach(([a,c]) => b.create('semicircle',[P[a],P[c]],{strokeColor:'#1b2a5b'}));
    return ()=>JXG.JSXGraph.freeBoard(b);
  },[]);
  return <div id={id} className="graph"/>;
}
