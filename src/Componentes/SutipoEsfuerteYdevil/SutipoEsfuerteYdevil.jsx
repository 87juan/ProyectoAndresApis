import './SutipoEsfuerteYdevil.css';
import SeccionFuerteA from './../SeccionFuerteA/SeccionFuerteA.jsx';
import { useState, useEffect } from 'react';
function SutipoEsfuerteYdevil(props) {
    
    let enlace= props.enlace;
    const [listPokemons, setListPokemons] = useState([])
    useEffect(() => {
        if(enlace == undefined || enlace == null) return;
        console.log(enlace);
        fetch(enlace)
        .then((data) => {return data.json()}) 
        .then( response=>{ 
            console.log(response.damage_relations.double_damage_from);
            setListPokemons(response.damage_relations.double_damage_from);
        });
    }, [])

    return (
    <>
        {
            listPokemons == undefined ?
                
            <></>
            
            :
            <></>
            
            }

        {
            listPokemons
                ? listPokemons.map((pokemon) => (
                    
                        <SeccionFuerteA nombre={pokemon.name}></SeccionFuerteA>
                        
                    ))
                : <></>
        }
    </>

    );

}

export default SutipoEsfuerteYdevil;