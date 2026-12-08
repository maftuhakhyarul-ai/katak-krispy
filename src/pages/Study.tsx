import {useState} from 'react'
import {Volume2} from 'lucide-react'
import {LEVELS} from '../data/levels'
import {MATERI} from '../data/materi'
import {speak} from '../utils/speak'
export default function Study({level}:{level:number}){
 const [seen,setSeen]=useState<number[]>([])
 return <div><div className="bg-yellow-100 rounded-2xl p-4 mb-3 text-sky-900"><b>📘 Catatan Materi</b><p className="mt-1" dir="auto">{MATERI[level-1]}</p></div>
 <p className="text-white text-sm mb-2">Ketuk kartu untuk melihat arti, ketuk 🔊 untuk mendengar. Dilihat: {seen.length}/{LEVELS[level-1].words.length}</p>
 <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">{LEVELS[level-1].words.map(([a,b],k)=><div key={k} onClick={()=>setSeen(s=>s.includes(k)?s:[...s,k])} className="bg-white rounded-xl p-3 text-center shadow-lg cursor-pointer hover:scale-105 transition">
 <div className="font-arab text-3xl" dir="rtl">{a}</div><div className="text-sm h-5 text-green-700">{seen.includes(k)?b:'• • •'}</div>
 <button onClick={e=>{e.stopPropagation();speak(a)}} className="mt-1 text-pink-500"><Volume2 size={20}/></button></div>)}</div></div>}
