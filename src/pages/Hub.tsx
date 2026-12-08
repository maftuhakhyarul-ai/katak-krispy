import {useState} from 'react'
import {ArrowLeft} from 'lucide-react'
import {LEVELS} from '../data/levels'
import Study from './Study'
import Memory from '../games/Memory'
import Pop from '../games/Pop'
import Listen from '../games/Listen'
const M=[['study','📘 Materi Belajar','Kartu kosakata + suara + catatan'],['memory','🃏 Memory Match','Cocokkan pasangan kata'],['pop','🫧 Bubble Pop','Pecahkan gelembung 30 detik'],['listen','🎧 Dengar & Pilih','Latih telinga bahasa Arab']]
export default function Hub({go}:{go:(p:string)=>void}){
 const [mode,setMode]=useState<string|null>(null),[level,setLevel]=useState(1)
 return <div className="relative min-h-screen p-4 max-w-2xl mx-auto pb-24">
 <button onClick={()=>mode?setMode(null):go('home')} className="text-white flex gap-1 mb-3"><ArrowLeft/>{mode?'Menu':'Beranda'}</button>
 <label className="text-white block mb-3">Pilih tema: <select value={level} onChange={e=>setLevel(+e.target.value)} className="rounded-lg p-1 text-sky-900">{LEVELS.map((l,i)=><option key={i} value={i+1}>{i+1}. {l.id}</option>)}</select></label>
 {!mode&&<div className="grid sm:grid-cols-2 gap-3">{M.map(([k,t,d])=><button key={k} onClick={()=>setMode(k)} className="bg-white/90 rounded-2xl p-4 text-left shadow-lg hover:scale-105 active:scale-95 transition"><div className="text-xl font-semibold">{t}</div><div className="text-sm">{d}</div></button>)}</div>}
 {mode==='study'&&<Study level={level}/>}{mode==='memory'&&<Memory level={level}/>}{mode==='pop'&&<Pop level={level}/>}{mode==='listen'&&<Listen level={level}/>}</div>}
