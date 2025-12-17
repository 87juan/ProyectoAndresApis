
import { useState } from 'react';
import "./BotonMasInformacion.css"
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import 'bootstrap/dist/css/bootstrap.min.css';
import SeccionStads from './../SeccionStads/SeccionStads.jsx';
function BotonMasInformacion(props) {
    const [show, setShow] = useState(false);

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);
    let jsonDeStads=[]
    // eslint-disable-next-line react-hooks/set-state-in-render
    jsonDeStads=props.jsonDeStads;
    let nombrepokemon=props.nombrepokemon;
    let urlImagenDefaultEnfrente=props.urlImagenDefaultEnfrente;

    return (
    <>
        <Button variant="primary" onClick={handleShow}>
            Mas informacion de {nombrepokemon}
        </Button>

        <Modal
            show={show}
            onHide={handleClose}
            backdrop="static"
            keyboard={false}
        >
        <Modal.Header closeButton>
            <Modal.Title> Version syni {nombrepokemon}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
                <div className='imagenInGame'>
                    
                    <img src={urlImagenDefaultEnfrente} alt="" />
                </div>

                <div className='seccionStads'>
                    {
                    jsonDeStads == undefined ?

                    <></>

                    :
                    <></>

                    }

                    {
                        jsonDeStads
                            ? jsonDeStads.map((stats) => (
                                <SeccionStads numeroStad={stats.base_stat} nombreStad={stats.stat.name}></SeccionStads>
                            ))
                        : <></>
                    }
                </div>
        </Modal.Body>

        <div className='boladecorativa'>
            
        </div>
        <div className='lineadecorativa'></div>
        </Modal>
        
    </>

    );

}

export default BotonMasInformacion;