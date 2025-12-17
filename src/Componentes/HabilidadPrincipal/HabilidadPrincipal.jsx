import './HabilidadPrincipal.css';
import { useState, useEffect } from 'react';
function HabilidadPrincipal(props) {
    
    let enlace= props.enlace;
    let tipo=props.tipo;
    const [listHabilidades, setListHabilidades] = useState([])
    useEffect(() => {
        if(enlace == undefined || enlace == null) return;
        console.log(enlace);
        fetch(enlace)
        .then((data) => {return data.json()}) 
        .then( response=>{ 
            setListHabilidades(response);
        });
    }, [])

    return (
    <>
        <div className='cartaHabilidadTipo'>
            <div>Habilidad Principal:</div>
            <div>Tipo Principal:</div>
        </div>

        <div className='cartaHabilidadTipoNomber'>
            <div>{listHabilidades.name}</div>
            <div>{tipo}</div>
        </div>
        <div className='lineaSeparadora'></div>
        
    </>

    );

}

export default HabilidadPrincipal;