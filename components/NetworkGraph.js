'use client'

import React, { useEffect, useState, useRef } from 'react';
import CytoscapeComponent from 'react-cytoscapejs';

const stylesheet = [
  {
    selector: 'node',
    style: {
      label: 'data(label)',
      shape: 'rectangle',
      'background-image': 'data(image)',
      'background-color': 'transparent',
      'background-opacity': 0,
      'background-clip': 'none',
      'background-fit': 'contain',
      'border-width': 0,
      'border-opacity': 0,
      width: 50,
      height: 50,
      'text-valign': 'top',
      'text-halign': 'center',
      'text-margin-y': 7,
      'font-size': 7,
      color: '#000',
    },
  },
  {
    selector: 'edge',
    style: {
      width: 1,
      'line-color': '#aaa',
      'target-arrow-color': '#aaa',
      'curve-style': 'bezier',
      'source-label': 'data(sourceLabel)',
      'target-label': 'data(targetLabel)',
      'source-text-offset': 10,
      'target-text-offset': 10,
      'source-text-margin-y': -5,
      'target-text-margin-y': -5,
      'font-size': 5,
      color: '#28a745',
      'text-background-color': '#fff',
      'text-background-opacity': 1,
      'text-background-shape': 'roundrectangle',
      'source-text-rotation': 'autorotate',
      'target-text-rotation': 'autorotate',
    },
  },
];

export default function NetworkGraph() {
  const [elements, setElements] = useState([]);
  const cyRef = useRef(null);
  const [positions, setPositions] = useState({}); // Estado para almacenar las posiciones de los nodos
  const [isFirstLoad, setIsFirstLoad] = useState(true); // Flag para saber si es la primera carga

  const fetchTopology = () => {
    fetch('http://10.54.119.3:4000/topologia')
      .then((res) => res.json())
      .then((data) => {
        const combined = [...data.nodos, ...data.enlaces];
        setElements(combined);
      })
      .catch((error) => {
        console.error('Error al obtener la topología:', error);
      });
  };

  // Llama al fetch al montar y luego cada minuto
  useEffect(() => {
    fetchTopology(); // primera carga

    const intervalId = setInterval(fetchTopology, 60000); // cada 60 segundos

    return () => clearInterval(intervalId); // limpieza
  }, []);

  useEffect(() => {
    if (cyRef.current && elements.length > 0) {
      if (isFirstLoad) {
        // Guardar posiciones actuales de los nodos solo en la primera carga
        const newPositions = {};
        cyRef.current.nodes().forEach((node) => {
          newPositions[node.id()] = node.position();
        });
        setPositions(newPositions);
        setIsFirstLoad(false); // Marcar que no es la primera carga
      } else {
        // Si no es la primera carga, solo actualiza los elementos sin ejecutar el layout
        cyRef.current.json({ elements });
      }
    }
  }, [elements]);

  useEffect(() => {
    if (cyRef.current && Object.keys(positions).length > 0) {
      // Restaurar las posiciones de los nodos después de actualizar los elementos
      cyRef.current.nodes().forEach((node) => {
        const nodeId = node.id();
        if (positions[nodeId]) {
          node.position(positions[nodeId]);
        }
      });
    }
  }, [positions]);

  // Evitar aplicar layout si las posiciones de los nodos ya están disponibles
  const layout = isFirstLoad ? null : { name: 'cose', animate: false };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-semibold text-center mb-6">Topologia de Red</h1>
      <CytoscapeComponent
        cy={(cy) => (cyRef.current = cy)}
        elements={elements}
        layout={layout} // Evitar layout en la primera carga
        stylesheet={stylesheet}
        style={{ width: '100%', height: '100vh' }}
      />
    </div>
  );
}
