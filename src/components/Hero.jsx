import {useEffect,useRef} from 'react';
import * as THREE from 'three';
import ClickSpark from '../reactbits/ClickSpark';
import BlurText from '../reactbits/BlurText';

export default function Hero({titre,auteur}){
  const ref = useRef();
  useEffect(()=>{
    const el=ref.current, sc=new THREE.Scene();
    const cam=new THREE.PerspectiveCamera(55,1,.1,100); cam.position.set(0,2,9);
    const rd=new THREE.WebGLRenderer({alpha:true,antialias:true});
    rd.setPixelRatio(Math.min(devicePixelRatio,2)); el.appendChild(rd.domElement);
    const taille=()=>{ cam.aspect=el.clientWidth/el.clientHeight; cam.updateProjectionMatrix(); rd.setSize(el.clientWidth,el.clientHeight); };
    taille(); addEventListener('resize',taille);
    // nappe de points qui ondule : z = sin(x) + cos(y)
    const plan=new THREE.PlaneGeometry(34,18,90,50); plan.rotateX(-Math.PI/2);
    const nappe=new THREE.Points(plan,new THREE.PointsMaterial({color:0x8b8cff,size:.06}));
    nappe.position.y=-1.5; sc.add(nappe);
    const solides=[new THREE.IcosahedronGeometry(1.3),new THREE.TorusKnotGeometry(.7,.2,80,8),new THREE.OctahedronGeometry(.9)].map((g,i)=>{
      const m=new THREE.LineSegments(new THREE.WireframeGeometry(g),new THREE.LineBasicMaterial({color:[0x6fd6f2,0xff7ab0,0xffd166][i],transparent:true,opacity:.7}));
      m.position.set([5,2.5,7.5][i],[2,.6,.4][i],[0,1,-1][i]); sc.add(m); return m;
    });
    let sx=0; const souris=e=>{sx=e.clientX/innerWidth-.5}; addEventListener('pointermove',souris);
    const calme=matchMedia('(prefers-reduced-motion: reduce)').matches, p=plan.attributes.position;
    rd.setAnimationLoop(ms=>{
      const t=calme?0:ms/1000;
      for(let i=0;i<p.count;i++) p.setY(i,.45*(Math.sin(p.getX(i)*.6+t)+Math.cos(p.getZ(i)*.7+t*1.3)));
      p.needsUpdate=true;
      solides.forEach((s,i)=>s.rotation.set(t*.2*(i+1),t*.25,0));
      cam.position.x+=(sx*3-cam.position.x)*.04; cam.lookAt(0,0,0); rd.render(sc,cam);
    });
    return ()=>{ rd.setAnimationLoop(null); removeEventListener('resize',taille); removeEventListener('pointermove',souris); rd.dispose(); el.innerHTML=''; };
  },[]);
  return <ClickSpark sparkColor="#ffd166" sparkCount={10} sparkRadius={28}>
    <header><div ref={ref} className="scene"/><BlurText text={titre} delay={120} className="grand"/><p>{auteur}</p></header>
  </ClickSpark>;
}
