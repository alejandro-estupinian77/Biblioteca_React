import React from 'react';

const LibroCard = ({ libro }) =>{
    return(

        <div className='libro-card'>
            <div className='card-header'>
                <div className="texto">
                        <h3>{libro.titulo}</h3>
                        <h4>{libro.autor} - {libro.editorial}</h4>
                </div>
            </div>

            <div className="card-cuerpo">
                <h5>Nivel: {libro.nivel}</h5>
                <h5>{libro.temas}</h5>
                <p>
                    {libro.porQue}
                </p>
            </div>

            <div className="card-footer">
                <button><a href={libro.linkCompra}>Ver Libro</a></button>
            </div>
        </div>


    );
}

export default LibroCard;