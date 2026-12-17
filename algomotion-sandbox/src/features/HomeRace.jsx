import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { NavLink, Link, Routes, Route, useParams } from 'react-router-dom';
import './home-race.css';

const messages = {
  vi: { home:'Trang chủ', algorithms:'Thuật toán', race:'Chế độ đua', sandbox:'Sandbox', hero:'Khám phá thuật toán qua từng bước', intro:'Học trực quan, quan sát cách xử lý dữ liệu và so sánh các thuật toán trên cùng một bộ dữ liệu.', start:'Bắt đầu học', choose:'Chọn thuật toán', sort:'Sắp xếp', search:'Tìm kiếm', select:'Selection Sort – Sắp xếp chọn', quick:'Quick Sort – Sắp xếp nhanh', linear:'Linear Search – Tìm kiếm tuần tự', binary:'Binary Search – Tìm kiếm nhị phân', raceIntro:'Hai thuật toán, cùng dữ liệu. So sánh số phép so sánh thực hiện.', sortingRace:'Đua sắp xếp', searchingRace:'Đua tìm kiếm', shuffle:'Dữ liệu mới', run:'Bắt đầu', reset:'Đặt lại', target:'Giá trị cần tìm', comparisons:'Phép so sánh', running:'Đang chạy', ready:'Sẵn sàng', done:'Hoàn thành', winner:'Ít phép so sánh hơn', tie:'Hai thuật toán hòa', pause:'Tạm dừng', resume:'Tiếp tục', found:'Tìm thấy tại chỉ số', missing:'Không tìm thấy', speed:'Tốc độ', back:'Về danh sách', notfound:'Không tìm thấy trang', note:'Kết quả dựa trên số phép so sánh trong mô phỏng, không phải thời gian chạy thực tế. Với tìm kiếm, cả hai dùng cùng mảng đã sắp xếp.', open:'Xem thuật toán', sandboxMissing:'Hãy kết nối trang Sandbox hiện có vào route /sandbox.' },
  en: { home:'Home', algorithms:'Algorithms', race:'Race Mode', sandbox:'Sandbox', hero:'Explore algorithms step by step', intro:'Learn visually, observe how data changes, and compare algorithms on the same input.', start:'Start learning', choose:'Choose an algorithm', sort:'Sorting', search:'Searching', select:'Selection Sort', quick:'Quick Sort', linear:'Linear Search', binary:'Binary Search', raceIntro:'Two algorithms, one dataset. Compare their number of comparisons.', sortingRace:'Sorting race', searchingRace:'Searching race', shuffle:'New data', run:'Start', reset:'Reset', target:'Search target', comparisons:'Comparisons', running:'Running', ready:'Ready', done:'Finished', winner:'Fewer comparisons', tie:'Both algorithms tie', pause:'Pause', resume:'Resume', found:'Found at index', missing:'Not found', speed:'Speed', back:'Back to algorithms', notfound:'Page not found', note:'Results count comparisons in this simulation, not actual execution time. Both search algorithms use the same sorted array.', open:'View algorithm', sandboxMissing:'Connect your existing Sandbox page to /sandbox.' },
};
const algorithms = [
  { id:'selection', label:'select', type:'sort', complexity:'O(n²)' },
  { id:'quick', label:'quick', type:'sort', complexity:'O(n log n)*' },
  { id:'linear', label:'linear', type:'search', complexity:'O(n)' },
  { id:'binary', label:'binary', type:'search', complexity:'O(log n)' },
];
const LanguageContext = createContext(null);
export function HomeRaceProvider({children}) {
  const [lang,setLang] = useState(() => { try { return localStorage.getItem('algomotion-lang') === 'en' ? 'en' : 'vi'; } catch { return 'vi'; } });
  useEffect(() => { try { localStorage.setItem('algomotion-lang',lang); } catch {} },[lang]);
  return <LanguageContext.Provider value={{lang,setLang,t:messages[lang]}}>{children}</LanguageContext.Provider>;
}
export function useFeatureLanguage(){ return useContext(LanguageContext); }
export function FeatureNav(){
  const {lang,setLang,t}=useFeatureLanguage();
  return <nav className="am-nav"><Link className="am-logo" to="/">AlgoMotion</Link><div className="am-links">{[['/',t.home],['/algorithms',t.algorithms],['/race',t.race],['/sandbox',t.sandbox]].map(([url,label])=><NavLink key={url} to={url} end={url==='/'}>{label}</NavLink>)}</div><div className="am-language">{['vi','en'].map(l=><button key={l} aria-pressed={lang===l} onClick={()=>setLang(l)}>{l.toUpperCase()}</button>)}</div></nav>;
}
export function HomePage(){
  const {t}=useFeatureLanguage();
  return <main className="am-main"><section className="am-hero"><div><span className="am-eyebrow">ALGORITHM VISUALIZER</span><h1 style={{ color: "#ffffff" }}>{t.hero}</h1><p>{t.intro}</p><div className="am-actions"><Link className="am-primary" to="/algorithms">{t.start}</Link><Link className="am-secondary" to="/race">{t.race}</Link></div></div><div className="am-art" aria-hidden="true">{[35,65,48,92,72,100,55].map((n,i)=><i key={i} style={{height:`${n}%`}} />)}</div></section><AlgorithmsMenu embedded/></main>;
}
export function AlgorithmsMenu({embedded=false}){
  const {t,lang}=useFeatureLanguage();
  return <section className={embedded?'am-menu':'am-main am-menu'}><h2>{t.choose}</h2><div className="am-grid">{algorithms.map((a,i)=><Link className="am-card" key={a.id} to={`/visualization/${a.id}`}><span className="am-eyebrow">0{i+1} · {t[a.type]}</span><h3>{t[a.label]}</h3><p>{a.complexity}</p><span className="am-card-link">{t.open} →</span></Link>)}</div><small className="am-muted">* Quick Sort: {lang==='vi'?'trung bình; xấu nhất O(n²)':'average; worst case O(n²)'}</small></section>;
}

// Standalone race simulation. Existing src/algorithms files are not modified.
function makeData(){ return Array.from({length:14},()=>Math.floor(Math.random()*90)+10); }
function trace(id,input,target){
  const a=[...input], frames=[]; let comparisons=0;
  const push=(active=[],found=-1,done=false)=>frames.push({values:[...a],active,found,done,comparisons});
  const compare=(i,j)=>{ comparisons++; push([i,j]); };
  push(); let found=-1;
  if(id==='selection'){
    for(let i=0;i<a.length-1;i++){let m=i; for(let j=i+1;j<a.length;j++){compare(m,j);if(a[j]<a[m])m=j;} if(m!==i){[a[i],a[m]]=[a[m],a[i]];push([i,m]);}}
  } else if(id==='quick'){
    const sort=(l,r)=>{if(l>=r)return;const p=a[r];let i=l-1;for(let j=l;j<r;j++){compare(j,r);if(a[j]<=p){i++;if(i!==j){[a[i],a[j]]=[a[j],a[i]];push([i,j]);}}} [a[i+1],a[r]]=[a[r],a[i+1]];push([i+1,r]);sort(l,i);sort(i+2,r);};sort(0,a.length-1);
  } else if(id==='linear'){
    for(let i=0;i<a.length;i++){comparisons++;push([i]);if(a[i]===target){found=i;break;}}
  } else if(id==='binary'){
    let l=0,r=a.length-1;while(l<=r){const m=Math.floor((l+r)/2);comparisons++;push([m]);if(a[m]===target){found=m;break;}if(a[m]<target)l=m+1;else r=m-1;}
  }
  push([],found,true);return frames;
}
function usePlayback(traces){
  const [step,setStep]=useState(0),[playing,setPlaying]=useState(false),[delay,setDelay]=useState(180);
  const end=Math.max(...traces.map(a=>a.length-1));
  useEffect(()=>{if(!playing||step>=end)return;const timer=setTimeout(()=>setStep(s=>s+1),delay);return()=>clearTimeout(timer);},[playing,step,end,delay]);
  const reset=()=>{setPlaying(false);setStep(0);};
  const toggle=()=>{if(step>=end){setStep(0);setPlaying(true);}else setPlaying(p=>!p);};
  return {step,playing:playing&&step<end,finished:step>=end,delay,setDelay,reset,toggle};
}
function Bars({frame,searching}){
  const {t}=useFeatureLanguage();
  return <><div className="am-bars">{frame.values.map((n,i)=><div key={i} className="am-bar-slot"><div className={`am-bar ${frame.found===i?'am-found':frame.active.includes(i)?'am-active':''}`} style={{height:`${n}%`}}><span>{n}</span></div></div>)}</div><p className="am-count">{t.comparisons}: <b>{frame.comparisons}</b></p>{frame.done&&searching&&<p>{frame.found>=0?`${t.found} ${frame.found}`:t.missing}</p>}</>;
}
function PlayControls({p,shuffle}){const {t}=useFeatureLanguage();return <div className="am-controls"><button className="am-primary" onClick={p.toggle}>{p.playing?t.pause:p.step>0&&!p.finished?t.resume:t.run}</button><button onClick={p.reset}>{t.reset}</button><button onClick={shuffle}>{t.shuffle}</button><label>{t.speed} <input type="range" min="40" max="500" step="20" value={540-p.delay} onChange={e=>p.setDelay(540-Number(e.target.value))}/></label></div>;}
export function RaceMode(){
  const {t}=useFeatureLanguage();const [mode,setMode]=useState('sort'),[raw,setRaw]=useState(makeData),[target,setTarget]=useState(()=>raw[7]);
  const data=useMemo(()=>mode==='search'?[...raw].sort((a,b)=>a-b):raw,[raw,mode]);
  const ids=mode==='sort'?['selection','quick']:['linear','binary'];
  const traces=useMemo(()=> (mode==='sort'?['selection','quick']:['linear','binary']).map(id=>trace(id,data,target)),[mode,data,target]);
  const p=usePlayback(traces);
  const current=traces.map(a=>a[Math.min(p.step,a.length-1)]);
  const names=ids.map(id=>t[algorithms.find(a=>a.id===id).label]);
  const newData=()=>{const a=makeData();p.reset();setRaw(a);setTarget(a[7]);};
  const winner=current[0].comparisons===current[1].comparisons?t.tie:`${t.winner}: ${names[current[0].comparisons<current[1].comparisons?0:1]}`;
  return <main className="am-main"><h1>{t.race}</h1><p className="am-muted">{t.raceIntro}</p><div className="am-controls"><button aria-pressed={mode==='sort'} onClick={()=>{p.reset();setMode('sort');}}>{t.sortingRace}</button><button aria-pressed={mode==='search'} onClick={()=>{p.reset();setMode('search');}}>{t.searchingRace}</button>{mode==='search'&&<label>{t.target} <input type="number" min="0" max="100" value={target} onChange={e=>{p.reset();setTarget(Number(e.target.value));}}/></label>}</div><PlayControls p={p} shuffle={newData}/><div className="am-race-grid">{current.map((f,i)=><article className="am-card" key={ids[i]}><h2>{names[i]}</h2><small>{f.done?t.done:p.playing?t.running:t.ready}</small><Bars frame={f} searching={mode==='search'}/></article>)}</div>{p.finished&&<p className="am-result" role="status">{winner}</p>}<p className="am-muted">{t.note}</p></main>;
}
// Optional fallback preview; replace its route element with existing VisualizationPage if available.
function AlgorithmPreview(){const {id}=useParams(),{t}=useFeatureLanguage();const a=algorithms.find(x=>x.id===id);return a?<SinglePreview key={id} a={a}/>:<main className="am-main">{t.notfound}</main>;}
function SinglePreview({a}){const {t}=useFeatureLanguage(),[raw,setRaw]=useState(makeData),[target,setTarget]=useState(()=>raw[7]);const data=useMemo(()=>a.id==='binary'?[...raw].sort((x,y)=>x-y):raw,[raw,a.id]);const traces=useMemo(()=>[trace(a.id,data,target)],[a.id,data,target]);const p=usePlayback(traces);const f=traces[0][Math.min(p.step,traces[0].length-1)];return <main className="am-main"><Link to="/algorithms">← {t.back}</Link><h1>{t[a.label]}</h1>{a.type==='search'&&<label>{t.target} <input type="number" value={target} onChange={e=>{p.reset();setTarget(Number(e.target.value));}}/></label>}<PlayControls p={p} shuffle={()=>{const next=makeData();p.reset();setRaw(next);setTarget(next[7]);}}/><article className="am-card"><Bars frame={f} searching={a.type==='search'}/></article></main>;}
function Placeholder({sandbox=false}){const {t}=useFeatureLanguage();return <main className="am-main"><p>{sandbox?t.sandboxMissing:t.notfound}</p><Link to="/">{t.home}</Link></main>;}
export default function HomeRaceApp({sandboxElement,visualizationElement}){return <HomeRaceProvider><div className="am-shell"><FeatureNav/><Routes><Route path="/" element={<HomePage/>}/><Route path="/algorithms" element={<AlgorithmsMenu/>}/><Route path="/race" element={<RaceMode/>}/><Route path="/visualization/:id" element={visualizationElement||<AlgorithmPreview/>}/><Route path="/sandbox" element={sandboxElement||<Placeholder sandbox/>}/><Route path="*" element={<Placeholder/>}/></Routes></div></HomeRaceProvider>;}
