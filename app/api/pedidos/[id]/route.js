import {NextResponse} from 'next/server';
import {pool} from '@/lib/db';
import {session} from '@/lib/session';
import {STATUS} from '@/lib/entities';
import {res,dbError} from '@/lib/api';
export async function PATCH(req,ctx){const params=await ctx.params;
 if(!(await session()))return res(401,'Não autenticado');
 const {status}=await req.json().catch(()=>({}));if(!STATUS.includes(status))return res(400,'Status inválido');
 const c=await pool.getConnection();
 try{await c.beginTransaction();
  const [[o]]=await c.query('SELECT status FROM pedidos WHERE id=? FOR UPDATE',[params.id]);
  if(!o){await c.rollback();return res(404,'Pedido não encontrado')}
  if(o.status==='cancelado'){await c.rollback();return res(400,'Pedido cancelado não pode ser alterado')}
  if(status==='cancelado')await c.query('UPDATE produtos p JOIN itens_pedido i ON i.produto_id=p.id SET p.estoque=p.estoque+i.quantidade WHERE i.pedido_id=?',[params.id]);
  await c.query('UPDATE pedidos SET status=? WHERE id=?',[status,params.id]);await c.commit();return NextResponse.json({ok:true})
 }catch(e){await c.rollback();return dbError(e)}finally{c.release()}}
export async function DELETE(req,ctx){const params=await ctx.params;
 const s=await session();if(!s)return res(401,'Não autenticado');if(s.role!=='admin')return res(403,'Apenas administradores podem excluir pedidos');
 try{await pool.query('DELETE FROM pedidos WHERE id=?',[params.id]);return NextResponse.json({ok:true})}catch(e){return dbError(e)}}