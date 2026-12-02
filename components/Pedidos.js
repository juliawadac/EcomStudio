'use client';
import {useEffect,useState,useCallback} from 'react';
import {STATUS} from '@/lib/entities';
const J={'Content-Type':'application/json'};
const brl=v=>Number(v).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
export default function Pedidos({role}){
 const [list,setList]=useState([]),[clientes,setC]=useState([]),[prods,setP]=useState([]),[status,setS]=useState(''),[q,setQ]=useState(''),[msg,setMsg]=useState('');
 const [cli,setCli]=useState(''),[cart,setCart]=useState([]),[pid,setPid]=useState(''),[qtd,setQtd]=useState(1);
 const load=useCallback(async()=>{const r=await fetch('/api/pedidos?'+new URLSearchParams({status,q})),d=await r.json();r.ok?setList(d):setMsg(d.error)},[status,q]);
 const loadP=async()=>setP(await(await fetch('/api/produtos')).json());
 useEffect(()=>{load()},[load]);
 useEffect(()=>{(async()=>{setC(await(await fetch('/api/clientes')).json());loadP()})()},[]);
 function add(){const p=prods.find(x=>x.id==pid),n=parseInt(qtd);
  if(!p)return setMsg('Selecione um produto');if(!(n>=1))return setMsg('Quantidade inválida');
  if(n+(cart.find(i=>i.produto_id===p.id)?.quantidade||0)>p.estoque)return setMsg(`Estoque disponível de "${p.nome}": ${p.estoque}`);
  setMsg('');setCart(c=>c.some(i=>i.produto_id===p.id)?c.map(i=>i.produto_id===p.id?{...i,quantidade:i.quantidade+n}:i):[...c,{produto_id:p.id,nome:p.nome,preco:p.preco,quantidade:n}])}
 const total=cart.reduce((s,i)=>s+i.preco*i.quantidade,0);
 async function finalizar(){if(!cli)return setMsg('Selecione o cliente');if(!cart.length)return setMsg('Carrinho vazio');
  const r=await fetch('/api/pedidos',{method:'POST',headers:J,body:JSON.stringify({cliente_id:cli,itens:cart})}),d=await r.json();
  if(!r.ok)return setMsg(d.error);setCart([]);setCli('');setMsg('');load();loadP()}
 async function mudar(id,st){const r=await fetch('/api/pedidos/'+id,{method:'PATCH',headers:J,body:JSON.stringify({status:st})});
  if(!r.ok)setMsg((await r.json()).error);else setMsg('');load();loadP()}
 async function del(id){if(!confirm('Excluir pedido?'))return;const r=await fetch('/api/pedidos/'+id,{method:'DELETE'});if(!r.ok)setMsg((await r.json()).error);else load()}
 return(<div><h1>Pedidos</h1>{msg&&<p className="err">{msg}</p>}
  <div className="card grid"><h3>Novo pedido (carrinho)</h3>
   <select value={cli} onChange={e=>setCli(e.target.value)}><option value="">Cliente...</option>{clientes.map(c=><option key={c.id} value={c.id}>{c.nome}</option>)}</select>
   <select value={pid} onChange={e=>setPid(e.target.value)}><option value="">Produto...</option>{prods.map(p=><option key={p.id} value={p.id} disabled={!p.estoque}>{p.nome} — {brl(p.preco)} ({p.estoque} em estoque)</option>)}</select>
   <input type="number" min="1" value={qtd} onChange={e=>setQtd(e.target.value)}/><button type="button" onClick={add}>Adicionar</button>
   {cart.map(i=><div key={i.produto_id}>{i.quantidade}x {i.nome} — {brl(i.preco*i.quantidade)} <button className="danger" onClick={()=>setCart(cart.filter(x=>x!==i))}>×</button></div>)}
   <div><b>Total: {brl(total)}</b> <button onClick={finalizar}>Finalizar pedido</button></div></div>
  <div className="bar"><input placeholder="Buscar por cliente ou nº..." value={q} onChange={e=>setQ(e.target.value)}/>
   <select value={status} onChange={e=>setS(e.target.value)}><option value="">Todos os status</option>{STATUS.map(s=><option key={s}>{s}</option>)}</select></div>
  <div className="wrap"><table><thead><tr><th>#</th><th>Cliente</th><th>Itens</th><th>Total</th><th>Vendedor</th><th>Data</th><th>Status</th><th/></tr></thead><tbody>
   {list.map(o=><tr key={o.id}><td>{o.id}</td><td>{o.cliente}</td><td>{o.itens}</td><td>{brl(o.total)}</td><td>{o.vendedor}</td><td>{new Date(o.criado_em).toLocaleDateString('pt-BR')}</td>
    <td><select value={o.status} disabled={o.status==='cancelado'} onChange={e=>mudar(o.id,e.target.value)}>{STATUS.map(s=><option key={s}>{s}</option>)}</select></td>
    <td>{role==='admin'&&<button className="danger" onClick={()=>del(o.id)}>Excluir</button>}</td></tr>)}
   {!list.length&&<tr><td colSpan="8">Nenhum pedido encontrado.</td></tr>}</tbody></table></div></div>)}
