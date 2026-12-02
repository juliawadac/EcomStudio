import Pedidos from '@/components/Pedidos';
import {session} from '@/lib/session';
export default async function Page(){const s=await session();return <Pedidos role={s.role}/>}
