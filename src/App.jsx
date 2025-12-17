import { useState, useEffect } from 'react';
import './App.css';
import SutipoEsfuerteYdevil from './Componentes/SutipoEsfuerteYdevil/SutipoEsfuerteYdevil.jsx';
import SeccionFuerteA from './Componentes/SeccionFuerteA/SeccionFuerteA.jsx';
import NewsCard from './Componentes/NewsCard/NewsCard.jsx';
import VersionYGrupo from './Componentes/VersionYGrupo/VersionYGrupo.jsx';
import HabilidadPrincipal from './Componentes/HabilidadPrincipal/HabilidadPrincipal.jsx';
import BotonMasInformacion from './Componentes/BotonMasInformacion/BotonMasInformacion.jsx'
function App() {
    const [, setpokemonUrlInicio]=useState([]);
    const [pokemonUrlSegundo, setpokemonUrlSegundo]=useState([]);

    

    useEffect(() => {

      fetch("https://pokeapi.co/api/v2/pokemon")
      .then((data) => {return data.json()}) 
      .then(async (response)=>{ 
          setpokemonUrlInicio(response.results);
          let cosas = await Promise.all( response.results.map( async (el) => {
  

            let result = await fetch(el.url);
            
            result = await result.json();

            return result;

          }));
          
          setpokemonUrlSegundo(cosas);
          console.log(cosas)
      });
  
      
        
    }, []);

    
  return (
    <>
    <div className='seccionPokemon'>
        {
            pokemonUrlSegundo == undefined ?
                
            <></>
            
            :
            <></>
            
            }

        {
            pokemonUrlSegundo
                ? pokemonUrlSegundo.map((pokemon) => (
                    
                        <div className='tarjetaPokemon'>
                                { pokemon != [] && pokemon != undefined ? (console.log(pokemon.game_indices[0].version.url)):""}
                                { pokemon != [] && pokemon != undefined ? (<NewsCard nombre={pokemon.forms[0].name}  forma={pokemon.forms[0].url} imagen={pokemon.sprites.front_default}></NewsCard>): "" }
                                { pokemon != [] && pokemon != undefined ? (<HabilidadPrincipal tipo={pokemon.types[0].type.name} enlace={pokemon.abilities[0].ability.url}></HabilidadPrincipal>) : "" }
                                <div className='tituloFuerteContra'>Fuerte contra</div>
                                <div className='fuerteContra'>
                                  { pokemon != [] && pokemonUrlSegundo[0] != undefined ? (<SutipoEsfuerteYdevil enlace={pokemon.types[0].type.url}></SutipoEsfuerteYdevil>) : "" }
                                </div>
                                <div className='versiones'>
                                  
                                  { pokemon != [] && pokemonUrlSegundo[0] != undefined ? (<VersionYGrupo enlace={pokemon.game_indices[0].version.url}></VersionYGrupo>) : "" }
                                </div>
                                <div className='botonSaberMas'>
                                  { pokemon != [] && pokemon != undefined ? (<BotonMasInformacion urlImagenDefaultEnfrente={pokemon.sprites.front_shiny} nombrepokemon={pokemon.forms[0].name} jsonDeStads={pokemon.stats}></BotonMasInformacion>) : "" }
                                </div>
                                
                        </div>
                        
                        
                        
                    ))
                : <></>
        }
    </div>
    <div className='decoracionDerecha'>
        <div className='cajaNegra'></div>
        <div className='SeccionBotones'>
            <div></div>
            <div></div>
            <div></div>
            <div></div>
            <div></div>
            <div></div>
            <div></div>
            <div></div>
            <div></div>
            <div></div>
        </div>
        <div className='secionMiniBotonesLaterales'>
          <div></div>
          <div></div>
        </div>

        <div className='seccion3'>

          <div>
              <div></div>
              <div></div>
          </div>

          <div>
              <div></div>
          </div>
        </div>

        <div className='botones'>
          <div><div></div></div>
          <div><div></div></div>
          <div><div></div></div>
          <div><div></div></div>
          <div><div></div></div>
          <div><div></div></div>
          <div><div></div></div>
          <div><div></div></div>
          <div><div></div></div>
          <div><div></div></div>
        </div>
    </div>

    <div className='decoracionIzquierda'>
      <div className='seccionBotoncitosColores'>
        <div className='rojo'>
          <div></div>
          <div></div>
        </div>
        <div className='amarillo'>
          <div></div>
          <div></div>
        </div>
        <div className='verde'>
          <div></div>
          <div></div>
        </div>
        <div>
          <div></div>
          <div></div>
        </div>
      </div>
      
    </div>

      
    </> 
    
  )
}

export default App


