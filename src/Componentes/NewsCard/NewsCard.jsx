import "./NewsCard.css"
function NewsCard(props) {
    
    let imagen= props.imagen;
    let forma=props.forma;
    let id = forma ? forma.split("/")[forma.split("/").length - 2] : null;
    let tipo=props.tipo;
    let nombre=props.nombre;

    if(id == undefined || id == null) return;
    console.log(imagen)
    console.log(id)
    console.log(tipo)
    
    return (
        
        <div className="tamaño">
            <div className="tituloPokemon">{nombre}</div>
            <div className="card-image-container">
                <div className="SeccionImagen">
                    <img className="tamañoIM" src={imagen} alt="" />
                </div>
            </div>
            <div className="card-category-container">
                <div className="posicionPokedex">
                    <div>Posicion en la pokedex: </div>
                    <div>{id}</div>
                </div>
            </div>
        </div>
        

    );

}

export default NewsCard;