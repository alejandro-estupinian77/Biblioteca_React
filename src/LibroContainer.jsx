import React from 'react';
import librosData from './libros.json';
import LibroCard from './LibroCard';

const LibrosContainer = ({categoriaFiltro}) =>{
    const categoriasFiltradas = categoriaFiltro === 'Todas'
    ? librosData.libros.categoria
    : librosData.libros.categoria.filter(cat => cat.nombre === categoriaFiltro);

    return (
        <div className='libros-contenedor'>

            {categoriasFiltradas.map((categoria) =>(
                <section key={categoria.nombre} className='seccion-categoria'>
                    <h2>{categoria.nombre}</h2>

                    <div className='libro-grid'>
                        {categoria.libro.map((libro) =>(
                            <LibroCard key={libro.id} libro={libro} />
                        ))}
                    </div>
                </section>
            ))}
        </div>
    );
};

export default LibrosContainer;