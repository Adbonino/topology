// app/components/Navbar.js
import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-blue-600 p-4 shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="text-white text-2xl font-semibold">
          <Link href="/">Descubrimiento de Red</Link>
        </div>
        <ul className="flex space-x-6">
          <li>
            <Link href="/nodos" className="text-white hover:bg-blue-700 p-2 rounded-md">Nodos</Link>
          </li>
          <li>
            <Link href="/enlaces" className="text-white hover:bg-blue-700 p-2 rounded-md">Enlaces</Link>
          </li>
          <li>
            <Link href="/topologia" className="text-white hover:bg-blue-700 p-2 rounded-md">Topología</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
