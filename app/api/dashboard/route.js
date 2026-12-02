import {NextResponse} from 'next/server';
import {pool} from '@/lib/db';
import {session} from '@/lib/session';
import {res,dbError} from '@/lib/api';
export async function GET(){
 if(!(await session()))return res(401,'Não autenticado');
 try{
  const [[k]]=await pool.query(`SELECT
   (SELECT COUNT(*) FROM pedidos WHERE DATE(criado_em)=CURDATE()) hoje,
   (SELECT COUNT(*) FROM pedidos WHERE DATE(criado_em)=CURDATE()-INTERVAL 1 DAY) ontem,
   (SELECT COALESCE(SUM(total),0) FROM pedidos WHERE DATE(criado_em)=CURDATE() AND status<>'cancelado') receita_hoje,
   (SELECT COALESCE(SUM(total),0) FROM pedidos WHERE DATE(criado_em)=CURDATE()-INTERVAL 1 DAY AND status<>'cancelado') receita_ontem,
   (SELECT COUNT(*) FROM pedidos WHERE status='pendente') pendentes,
   (SELECT COUNT(*) FROM produtos WHERE estoque<=10) estoque_baixo`);
  const [serie]=await pool.query(`WITH RECURSIVE d(dia,n) AS (SELECT CURDATE()-INTERVAL 6 DAY,1 UNION ALL SELECT dia+INTERVAL 1 DAY,n+1 FROM d WHERE n<7)
   SELECT DATE_FORMAT(d.dia,'%d/%m') dia, COALESCE(SUM(p.total),0) total FROM d
   LEFT JOIN pedidos p ON DATE(p.criado_em)=d.dia AND p.status<>'cancelado' GROUP BY d.dia ORDER BY d.dia`);
  const [recentes]=await pool.query(`SELECT p.id,p.status,p.total,c.nome cliente FROM pedidos p JOIN clientes c ON c.id=p.cliente_id ORDER BY p.id DESC LIMIT 5`);
  return NextResponse.json({...k,serie,recentes});
 }catch(e){return dbError(e)}}