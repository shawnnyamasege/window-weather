import '../styles/ErrorMessage.css' 

function ErrorMessage({message}) {
    return(
        <div className="error">
            Eror: {message}
            </div>
    )
}

export default ErrorMessage