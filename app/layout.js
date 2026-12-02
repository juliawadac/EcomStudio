import './globals.css';
import {session} from '@/lib/session';
import Nav from '@/components/Nav';
export const metadata={title:'Loja - Painel'};
export default async function Root({children}){const s=await session();
 return(<html lang="pt-BR"><body>{s&&<Nav user={s}/>}<main>{children}</main></body></html>)}
