import {NextResponse} from 'next/server';
import bcrypt from 'bcryptjs';
import {pool} from '@/lib/db';
import {sign} from '@/lib/jwt';
import {res,dbError} from '@/lib/api';
export async function POST(req){
 const {email,senha}=await req.json().catch(()=>({}));
 if(!email||!senha)return res(400,'Informe e-mail e senha');
 try{const [[u]]=await pool.query('SELECT id,nome,senha_hash,perfil FROM usuarios WHERE email=?',[email]);
  if(!u||!(await bcrypt.compare(senha,u.senha_hash)))return res(401,'E-mail ou senha inválidos');
  const r=NextResponse.json({ok:true});
  r.cookies.set('token',await sign({id:u.id,nome:u.nome,role:u.perfil}),{httpOnly:true,sameSite:'lax',path:'/',maxAge:28800});return r
 }catch(e){return dbError(e)}}
