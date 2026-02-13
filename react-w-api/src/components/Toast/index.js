import { useEffect, useState } from 'react';
import './toast.scss';
const Toast = ({text, type = "success"}) => {
    const [isVisible, setIsVisible] = useState(true);

    const handleDismiss = () => {
        setIsVisible(false);
    };

    /**
     * TODO: Add dissmiss button and allow user to manually dismiss the toast before the timeout.
     * Also maybe add error toast type and style accordingly.
     */

    useEffect(() => {
        const timer = setTimeout(() => {
            handleDismiss();
        }, 3000);
        return () => clearTimeout(timer);
    }, []);

    if (!isVisible) return null;

    return (
        <div className={`toast toast--${type}`}>
            <div className="toast__inner">
                <span>{text}</span>
            </div>
        </div>
    );
}

export default Toast;