import {NextResponse} from 'next/server';
import {pool} from '@/lib/db';
import {validate} from '@/lib/entities';
import {guard,res,dbError,prep} from '@/lib/api';
export async function PUT(req,ctx){const params=await ctx.params;
 const g=await guard(params.entity,'write');if(g.err)return g.err;
 const {e,v}=validate(g.cfg.fields,await req.json().catch(()=>({})),false);if(e.length)return res(400,e.join('; '));
 try{await pool.query(`UPDATE ${g.cfg.table} SET ? WHERE id=?`,[await prep(v),params.id]);return NextResponse.json({ok:true})}catch(x){return dbError(x)}}
export async function DELETE(req,ctx){const params=await ctx.params;
 const g=await guard(params.entity,'remove');if(g.err)return g.err;
 if(params.entity==='usuarios'&&+params.id===g.s.id)return res(400,'Você não pode excluir seu próprio usuário');
 try{await pool.query(`DELETE FROM ${g.cfg.table} WHERE id=?`,[params.id]);return NextResponse.json({ok:true})}catch(x){return dbError(x)}}