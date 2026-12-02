import {NextResponse} from 'next/server';
import {verify} from './lib/jwt';
export async function proxy(req){
 const p=req.nextUrl.pathname;
 if(p==='/login'||p==='/api/login')return NextResponse.next();
 const s=await verify(req.cookies.get('token')?.value);
 if(!s)return p.startsWith('/api')?NextResponse.json({error:'Não autenticado'},{status:401}):NextResponse.redirect(new URL('/login',req.url));
 if(p.startsWith('/usuarios')&&s.role!=='admin')return NextResponse.redirect(new URL('/',req.url));
 return NextResponse.next();
}
export const config={matcher:['/((?!_next|favicon.ico).*)']};