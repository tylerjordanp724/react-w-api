import './toast.scss';
const Toast = ({text, type, dismissable}) => {

    return (
        <div className={`toast toast--${type}`}>
            <div className="toast__inner">
                <span>{text}</span>
                {dismissable && (
                    <div className="close-btn">
                        <div className="close-btn__slice"></div>
                        <div className="close-btn__slice"></div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Toast;