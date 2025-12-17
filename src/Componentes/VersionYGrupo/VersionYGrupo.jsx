import './VersionYGrupo.css';
import { useState, useEffect } from 'react';
function VersionYGrupo(props) {
    
    let enlace= props.enlace;
    const [listVersiones, setListVersiones] = useState([])
    const [grupoversion,setGrupoversion]= useState([])
    useEffect(() => {
        if(enlace == undefined || enlace == null) return;
        console.log(enlace);
        fetch(enlace)
        .then((data) => {return data.json()}) 
        .then( response=>{ 
            
            setListVersiones(response);
            setGrupoversion(response.version_group.name);
        });
    }, [])

    return (
    <>
        <div>Version:  {listVersiones.name}</div>
        <div>Grupo:    {grupoversion}</div>
    </>

    );

}

export default VersionYGrupo;