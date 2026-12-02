'use client';
import Link from 'next/link';
import {useRouter} from 'next/navigation';
export default function Nav({user}){const r=useRouter();
 async function out(){await fetch('/api/logout',{method:'POST'});r.push('/login');r.refresh()}
 return(<nav><Link href="/dashboard">Dashboard</Link><Link href="/pedidos">Pedidos</Link><Link href="/produtos">Produtos</Link><Link href="/clientes">Clientes</Link>
  {user.role==='admin'&&<Link href="/usuarios">Usuários</Link>}
  <span className="sp"/><small>{user.nome} ({user.role})</small><button onClick={out}>Sair</button></nav>)}
