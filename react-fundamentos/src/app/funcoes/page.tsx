export default function Page() {
    
    function titulo() {
        return (
            <div>
                <h1>Titulo</h1>
                <h2>Subtítulo</h2>
            </div>
        )
    }

    return (
        <div>
            {titulo()}
            <hr />
        </div>
    )
}