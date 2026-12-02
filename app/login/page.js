'use client';
import {useState} from 'react';
import {useRouter} from 'next/navigation';
export default function Login(){
 const r=useRouter(),[email,setE]=useState(''),[senha,setS]=useState(''),[msg,setM]=useState('');
 async function go(ev){ev.preventDefault();
  if(!email.trim()||!senha)return setM('Informe e-mail e senha');
  const x=await fetch('/api/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email,senha})});
  if(!x.ok)return setM((await x.json()).error);r.push('/dashboard');r.refresh()}
 return(<div className="split">
  <form className="side" onSubmit={go}>
   <div className="logo"><span className="mark">E</span>EcomStudio</div>
   <div><h1>Bem-vindo de volta</h1><p className="sub">Entre para gerenciar produtos, clientes e pedidos.</p></div>
   {msg&&<p className="err">{msg}</p>}
   <label>E-mail<input type="email" placeholder="seu@email.com" value={email} onChange={e=>setE(e.target.value)}/></label>
   <label>Senha<input type="password" placeholder="••••••••" value={senha} onChange={e=>setS(e.target.value)}/></label>
   <button>Entrar</button>
   <small>Demo: admin@loja.com / admin123 · func@loja.com / func123</small>
  </form>
  <div className="art">
   <div className="copy">
    <span className="tag">Painel de gestão</span>
    <h2>Venda mais.<br/>Gerencie menos.</h2>
    <p>Pedidos, estoque e clientes num só lugar, de forma simples e organizada.</p>
   </div>
   <div className="mock">
    <div className="stats">
     <div><small>Pedidos hoje</small><b>24</b><em>▲ 12%</em></div>
     <div><small>Receita</small><b>R$ 8.420</b><em>▲ 8%</em></div>
    </div>
    <div className="chart">{[40,65,50,80,60,95,75].map((h,i)=><span key={i} style={{height:h+'%'}}/>)}</div>
    <ul className="orders">
     <li><span>#1042 · Ana Souza</span><i className="pill ok">Enviado</i></li>
     <li><span>#1041 · Bruno Lima</span><i className="pill wait">Pago</i></li>
     <li><span>#1040 · Carla Dias</span><i className="pill new">Pendente</i></li>
    </ul>
    <div className="chip">✓ Estoque atualizado</div>
   </div>
  </div>
 </div>)}