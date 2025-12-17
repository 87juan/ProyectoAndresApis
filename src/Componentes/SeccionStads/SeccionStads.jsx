
function SeccionStads(props) {
    
    let nombreStad= props.nombreStad;
    let numeroStad= props.numeroStad;

    return (
    <>
        <div className="tamaño">
            {
                nombreStad == undefined || numeroStad == undefined ?

                <></>

                :
                <></>
            }
            {
                
                <>
                    <div className="ocupaElStad">
                            {nombreStad} :  {numeroStad}
                    </div>
                </>
            }
        </div>
    </>

    );

}

export default SeccionStads;