import './button.scss';

const Button = ({className, text, type, onClick}) => {
    return (
        <>
            {type === "submit" ? (
                <input className={className} type={type} value={text} onSubmit={onClick} onClick={onClick}/>
            ) : (<button className={className} onClick={onClick}>{text}</button>)}
        </>
    );
}

export default Button;