import LibrosContainer from './LibroContainer';
import './App.css';
import './LibroContainer.css';
import './Card.css';
import { useState } from 'react';

function App() {
  const [categoriaFiltro, setCategoriaFiltro] = useState('Todas');
  const categorias = ['Todas', 'CSS', 'JavaScript', 'React'];

  return (
     <>
            <header className="encabezado-biblioteca">
                <div className="contenedor-logo">
                    <h1>URL Biblioteca</h1>
                </div>
                <nav className="nav-bar">
                    <a href=''>Inicio</a>
                    <a href=''>Biblioteca</a>
                    <a href=''>Mis libros</a>
                </nav>
            </header>
            <section className='biblioteca'>
              
              <div className='contenedor-categoria'>
                {categorias.map((categoria)=>(
                  <button key={categoria} onClick={()=>setCategoriaFiltro(categoria)} className={`filtro-btn ${
                  categoriaFiltro === categoria ? 'active' : ''}`}>
                    {categoria === 'Todas' ? 'Todas' : categoria}
                  </button>
                ))}
              </div>
              

              <LibrosContainer categoriaFiltro={categoriaFiltro}></LibrosContainer>
              
              
            </section>
      </>
  );
}

export default App;
