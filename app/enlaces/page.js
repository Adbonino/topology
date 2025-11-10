// app/conexiones/page.js

export default async function ConexionesPage() {
  const res = await fetch('http://10.54.119.3:4000/enlaces', { cache: 'no-store' });
  const conexiones = await res.json();

  return (
    <div className="p-6">
      <h1 className="text-3xl font-semibold text-center mb-6">Conexiones de Nodos</h1>
      <table className="min-w-full bg-white border border-gray-200 rounded-lg shadow-md">
        <thead>
          <tr className="bg-gray-100">
            <th className="py-3 px-4 text-left text-sm font-medium text-gray-700">ID</th>
            <th className="py-3 px-4 text-left text-sm font-medium text-gray-700">Fuente</th>
            <th className="py-3 px-4 text-left text-sm font-medium text-gray-700">Etiqueta Fuente</th>
            <th className="py-3 px-4 text-left text-sm font-medium text-gray-700">Destino</th>
            <th className="py-3 px-4 text-left text-sm font-medium text-gray-700">Etiqueta Destino</th>
          </tr>
        </thead>
        <tbody>
          {conexiones.map((conexion) => (
            <tr key={conexion.id} className="border-b hover:bg-gray-50">
              <td className="py-3 px-4 text-sm text-gray-600">{conexion.id}</td>
              <td className="py-3 px-4 text-sm text-gray-600">{conexion.source}</td>
              <td className="py-3 px-4 text-sm text-gray-600">{conexion.sourceLabel}</td>
              <td className="py-3 px-4 text-sm text-gray-600">{conexion.target}</td>
              <td className="py-3 px-4 text-sm text-gray-600">{conexion.targetLabel}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
