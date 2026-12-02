import {NextResponse} from 'next/server';
import {pool} from '@/lib/db';
import {validate} from '@/lib/entities';
import {guard,res,dbError,prep} from '@/lib/api';
export async function GET(req,ctx){const params=await ctx.params;
 const g=await guard(params.entity,'read');if(g.err)return g.err;const {cfg}=g,sp=req.nextUrl.searchParams;
 const q=sp.get('q')||'',ord=cfg.order.includes(sp.get('ord'))?sp.get('ord'):'id',dir=sp.get('dir')==='desc'?'DESC':'ASC';
 let sql=`SELECT ${cfg.cols} FROM ${cfg.table}`,a=[];
 if(q){sql+=' WHERE '+cfg.search.map(c=>`${c} LIKE ?`).join(' OR ');a=cfg.search.map(()=>`%${q}%`)}
 try{const [r]=await pool.query(`${sql} ORDER BY ${ord} ${dir}`,a);return NextResponse.json(r)}catch(e){return dbError(e)}}
export async function POST(req,ctx){const params=await ctx.params;
 const g=await guard(params.entity,'write');if(g.err)return g.err;
 const {e,v}=validate(g.cfg.fields,await req.json().catch(()=>({})),true);if(e.length)return res(400,e.join('; '));
 try{const [r]=await pool.query(`INSERT INTO ${g.cfg.table} SET ?`,[await prep(v)]);return NextResponse.json({id:r.insertId},{status:201})}catch(x){return dbError(x)}}