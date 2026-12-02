import {NextResponse} from 'next/server';
import bcrypt from 'bcryptjs';
import {session} from './session';
import {entities} from './entities';
export const res=(s,error)=>NextResponse.json({error},{status:s});
export async function guard(entity,action){
 const cfg=entities[entity];if(!cfg)return{err:res(404,'Recurso não encontrado')};
 const s=await session();if(!s)return{err:res(401,'Não autenticado')};
 if(!cfg[action].includes(s.role))return{err:res(403,'Você não tem permissão para esta ação')};
 return{cfg,s}}
export function dbError(e){console.error(e);
 if(e.code==='ER_DUP_ENTRY')return res(409,'Já existe um registro com este valor (e-mail duplicado).');
 if(e.code==='ER_ROW_IS_REFERENCED_2')return res(409,'Não é possível excluir: há registros vinculados (ex.: pedidos).');
 return res(500,'Erro interno. Tente novamente mais tarde.')}
export async function prep(v){if('senha'in v){if(v.senha)v.senha_hash=await bcrypt.hash(v.senha,10);delete v.senha}return v}
