// app/nodos/page.js

export default async function NodosPage() {
  const res = await fetch('http://10.54.119.3:4000/nodos', { cache: 'no-store' });
  const nodos = await res.json();

  return (
    <div className="p-6">
      <h1 className="text-3xl font-semibold text-center mb-6">Lista de Nodos</h1>
      <table className="min-w-full bg-white border border-gray-200 rounded-lg shadow-md">
        <thead>
          <tr className="bg-gray-100">
            <th className="py-3 px-4 text-left text-sm font-medium text-gray-700">ID</th>
            <th className="py-3 px-4 text-left text-sm font-medium text-gray-700">Label</th>
            <th className="py-3 px-4 text-left text-sm font-medium text-gray-700">Imagen</th>
          </tr>
        </thead>
        <tbody>
          {nodos.map((nodo) => (
            <tr key={nodo.id} className="border-b hover:bg-gray-50">
              <td className="py-3 px-4 text-sm text-gray-600">{nodo.id}</td>
              <td className="py-3 px-4 text-sm text-gray-600">{nodo.label}</td>
              <td className="py-3 px-4 text-sm text-center">
                <img src={nodo.image} alt={nodo.label} className="mx-auto w-8 h-8 rounded-full" />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}



