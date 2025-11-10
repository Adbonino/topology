// app/conexiones/page.js

export default async function ConexionesPage() {
  const res = await fetch('http://10.54.119.3:4000/enlaces', { cache: 'no-store' });
  const conexiones = await res.json();

  return (
    <div className="p-6">
      <h1 className="text-3xl font-semibold text-center mb-6">Informacion de Contacto</h1>

      Logicalis Argentina S.A.
      
    </div>
  );
}
