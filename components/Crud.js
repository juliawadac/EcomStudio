'use client';
import {useEffect,useState,useCallback} from 'react';
import {entities,validate} from '@/lib/entities';
const J={'Content-Type':'application/json'};
const fmt=(f,v)=>f.name==='preco'?Number(v).toLocaleString('pt-BR',{style:'currency',currency:'BRL'}):(v??'');
export default function Crud({entity,role}){
 const cfg=entities[entity],canW=cfg.write.includes(role),canD=cfg.remove.includes(role),cols=cfg.fields.filter(f=>f.type!=='password');
 const [rows,setRows]=useState([]),[q,setQ]=useState(''),[ord,setOrd]=useState('id'),[dir,setDir]=useState('asc'),[form,setForm]=useState(null),[msg,setMsg]=useState('');
 const load=useCallback(async()=>{const r=await fetch(`/api/${entity}?`+new URLSearchParams({q,ord,dir})),d=await r.json();r.ok?setRows(d):setMsg(d.error)},[entity,q,ord,dir]);
 useEffect(()=>{load()},[load]);
 async function save(ev){ev.preventDefault();const {e}=validate(cfg.fields,form,!form.id);if(e.length)return setMsg(e.join('; '));
  const r=await fetch(`/api/${entity}${form.id?'/'+form.id:''}`,{method:form.id?'PUT':'POST',headers:J,body:JSON.stringify(form)});
  const d=await r.json();if(!r.ok)return setMsg(d.error);setForm(null);setMsg('');load()}
 async function del(id){if(!confirm('Excluir este registro?'))return;const r=await fetch(`/api/${entity}/${id}`,{method:'DELETE'});
  if(r.ok){setMsg('');load()}else setMsg((await r.json()).error)}
 return(<div><div className="bar"><h1>{cfg.title}</h1>{canW&&<button onClick={()=>{setForm({});setMsg('')}}>+ Novo</button>}</div>
  {msg&&<p className="err">{msg}</p>}
  {form&&<form className="card grid" onSubmit={save}>{cfg.fields.map(f=><label key={f.name}>{f.label}
   {f.type==='select'?<select value={form[f.name]??''} onChange={e=>setForm({...form,[f.name]:e.target.value})}><option value="">Selecione</option>{f.options.map(o=><option key={o}>{o}</option>)}</select>
   :<input type={f.type||'text'} step={f.step} placeholder={f.type==='password'&&form.id?'(deixe vazio para manter)':''} value={form[f.name]??''} onChange={e=>setForm({...form,[f.name]:e.target.value})}/>}</label>)}
   <div><button>Salvar</button> <button type="button" className="sec" onClick={()=>{setForm(null);setMsg('')}}>Cancelar</button></div></form>}
  <div className="bar"><input placeholder="Buscar..." value={q} onChange={e=>setQ(e.target.value)}/>
   <select value={ord} onChange={e=>setOrd(e.target.value)}>{cfg.order.map(o=><option key={o}>{o}</option>)}</select>
   <select value={dir} onChange={e=>setDir(e.target.value)}><option value="asc">Crescente</option><option value="desc">Decrescente</option></select></div>
  <div className="wrap"><table><thead><tr>{cols.map(f=><th key={f.name}>{f.label}</th>)}<th/></tr></thead><tbody>
   {rows.map(r=><tr key={r.id}>{cols.map(f=><td key={f.name}>{fmt(f,r[f.name])}</td>)}
    <td>{canW&&<button className="sec" onClick={()=>{setForm({...r});setMsg('')}}>Editar</button>} {canD&&<button className="danger" onClick={()=>del(r.id)}>Excluir</button>}</td></tr>)}
   {!rows.length&&<tr><td colSpan={cols.length+1}>Nenhum registro encontrado.</td></tr>}</tbody></table></div></div>)}
