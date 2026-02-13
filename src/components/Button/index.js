import './button.scss';

const Button = ({className="btn", text, type="button", onClick}) => {
    return (
        <button className={className} type={type} onClick={onClick}>
            {text}
        </button>
    );
}

export default Button;