
import './SeccionFuerteA.css';
function SeccionFuerteA(props) {
    
    let nombre= props.nombre;
    
    return (
        
        <div className="tamaño">
            {
                nombre == undefined ?

                <></>

                :
                <></>
            }
            {
                
                <>
                    <div className="tiposDebiles">
                        {nombre}
                    </div>
                </>
            }
        </div>

    );

}

export default SeccionFuerteA;