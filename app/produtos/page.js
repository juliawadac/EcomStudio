import Crud from '@/components/Crud';
import {session} from '@/lib/session';
export default async function Page(){const s=await session();return <Crud entity="produtos" role={s.role}/>}
