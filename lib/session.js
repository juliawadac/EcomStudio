import {cookies} from 'next/headers';
import {verify} from './jwt';
export async function session(){const t=(await cookies()).get('token')?.value;return t?verify(t):null}