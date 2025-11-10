
// app/api/topologia/route.ts
import { NextResponse } from 'next/server';

export async function GET() {
  const localNode = 'nodo1';
  const url = `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/10.54.100.248_lldp.json`;

  const res = await fetch(url);
  const jsonData = await res.json();

  const links = jsonData.TABLE_nbor.ROW_nbor.map((neighbor: any) => ({
    data: {
      source: localNode,
      target: neighbor.chassis_id,
      sourceLabel: neighbor.l_port_id,
      targetLabel: neighbor.port_id,
    },
  }));

  return NextResponse.json(links);
}
