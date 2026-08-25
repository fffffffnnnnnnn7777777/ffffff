import { login } from '@/lib/actions';
export default function Login(){return <main className="hero"><form action={login as never} className="card" style={{width:360}}><h1>Admin Login</h1><input name="email" type="email" placeholder="admin@asilabik.com"/><br/><br/><input name="password" type="password" placeholder="Password"/><br/><br/><button>Login</button></form></main>}
