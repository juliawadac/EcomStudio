import {NextResponse} from 'next/server';
import {pool} from '@/lib/db';
import {session} from '@/lib/session';
import {STATUS} from '@/lib/entities';
import {res,dbError} from '@/lib/api';
export async function GET(req){
 if(!(await session()))return res(401,'Não autenticado');
 const sp=req.nextUrl.searchParams,st=sp.get('status')||'',q=sp.get('q')||'';
 let sql=`SELECT p.id,p.status,p.total,p.criado_em,c.nome cliente,u.nome vendedor,
  (SELECT GROUP_CONCAT(CONCAT(i.quantidade,'x ',pr.nome) SEPARATOR ', ') FROM itens_pedido i JOIN produtos pr ON pr.id=i.produto_id WHERE i.pedido_id=p.id) itens
  FROM pedidos p JOIN clientes c ON c.id=p.cliente_id JOIN usuarios u ON u.id=p.usuario_id WHERE 1=1`;const a=[];
 if(STATUS.includes(st)){sql+=' AND p.status=?';a.push(st)}
 if(q){sql+=' AND (c.nome LIKE ? OR p.id=?)';a.push(`%${q}%`,parseInt(q)||0)}
 try{const [r]=await pool.query(sql+' ORDER BY p.id DESC',a);return NextResponse.json(r)}catch(e){return dbError(e)}}
export async function POST(req){
 const s=await session();if(!s)return res(401,'Não autenticado');
 const b=await req.json().catch(()=>({})),itens=Array.isArray(b.itens)?b.itens:[];
 if(!Number.isInteger(+b.cliente_id)||!itens.length)return res(400,'Informe o cliente e ao menos um item');
 const c=await pool.getConnection();
 try{await c.beginTransaction();let total=0;const linhas=[];
  for(const it of itens){const n=+it.quantidade;if(!Number.isInteger(n)||n<1)throw new Error('ITEM');
   const [[p]]=await c.query('SELECT id,nome,preco,estoque FROM produtos WHERE id=? FOR UPDATE',[it.produto_id]);
   if(!p)throw new Error('ITEM');if(p.estoque<n)throw Object.assign(new Error('EST'),{nome:p.nome});
   total+=p.preco*n;linhas.push([p.id,n,p.preco]);await c.query('UPDATE produtos SET estoque=estoque-? WHERE id=?',[n,p.id])}
  const [r]=await c.query('INSERT INTO pedidos (cliente_id,usuario_id,total) VALUES (?,?,?)',[b.cliente_id,s.id,total.toFixed(2)]);
  await c.query('INSERT INTO itens_pedido (pedido_id,produto_id,quantidade,preco_unit) VALUES ?',[linhas.map(l=>[r.insertId,...l])]);
  await c.commit();return NextResponse.json({id:r.insertId},{status:201})
 }catch(e){await c.rollback();
  if(e.message==='EST')return res(400,`Estoque insuficiente para "${e.nome}"`);
  if(e.message==='ITEM')return res(400,'Item do pedido inválido');return dbError(e)
 }finally{c.release()}}
