'use client';
import {useEffect,useState} from 'react';
import Link from 'next/link';
const brl=v=>Number(v).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const compact=v=>v?Number(v).toLocaleString('pt-BR',{notation:'compact',maximumFractionDigits:1}):'–';
const pct=(a,b)=>b?Math.round((a-b)/b*100):null;
const PILL={pendente:'new',pago:'wait',enviado:'ok',entregue:'ok',cancelado:'bad'};
const Trend=({v})=>v===null?<em className="flat">sem dados de ontem</em>:<em className={v<0?'down':''}>{v<0?'▼':'▲'} {Math.abs(v)}% vs ontem</em>;
export default function Dashboard(){
 const [d,setD]=useState(null),[err,setErr]=useState('');
 useEffect(()=>{(async()=>{const r=await fetch('/api/dashboard'),j=await r.json();r.ok?setD(j):setErr(j.error)})()},[]);
 if(err)return <p className="err">{err}</p>;
 if(!d)return <p>Carregando...</p>;
 const max=Math.max(...d.serie.map(s=>s.total),1),totalSemana=d.serie.reduce((s,x)=>s+x.total,0);
 return(<div><div className="bar"><h1>Dashboard</h1></div>
  <div className="dash-stats">
   <div className="card"><small>Pedidos hoje</small><b>{d.hoje}</b><Trend v={pct(d.hoje,d.ontem)}/></div>
   <div className="card"><small>Receita hoje</small><b>{brl(d.receita_hoje)}</b><Trend v={pct(d.receita_hoje,d.receita_ontem)}/></div>
   <div className="card"><small>Pedidos pendentes</small><b>{d.pendentes}</b><Link href="/pedidos">Ver pedidos →</Link></div>
   <div className="card"><small>Estoque baixo (≤ 10 un.)</small><b>{d.estoque_baixo}</b><Link href="/produtos">Ver produtos →</Link></div>
  </div>
  <div className="dash-cols">
   <div className="card"><h3>Receita dos últimos 7 dias</h3><p className="sub">Total: {brl(totalSemana)}</p>
    <div className="dash-bars">{d.serie.map((s,i)=><div key={i} className="bcol" title={brl(s.total)}>
     <span>{compact(s.total)}</span><i className={i===6?'hoje':''} style={{height:Math.max(Math.round(s.total/max*150),4)+'px'}}/><small>{s.dia}</small></div>)}</div></div>
   <div className="card"><h3>Pedidos recentes</h3>
    <ul className="dash-list">{d.recentes.map(o=><li key={o.id}><span>#{o.id} · {o.cliente}<small>{brl(o.total)}</small></span><i className={'pill '+PILL[o.status]}>{o.status}</i></li>)}
     {!d.recentes.length&&<li>Nenhum pedido ainda.</li>}</ul>
    <Link href="/pedidos">Ver todos →</Link></div>
  </div></div>)}