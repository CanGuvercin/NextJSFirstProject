import Link from 'next/link';
import Header from './app/components/Header';

export default function Home() {

  console.log('Rendering Home Page');
  return (
    <main>
      <Header />
      <img src="/logo.png" alt="A server surrounded by magic sparkles." />
      <h1>Welcome to this NextJS Course!</h1>
      <p>🔥 Let&apos;s get started! 🔥</p>
      <p><Link href="/about">Click to About us</Link></p>
    </main>
  );
}
