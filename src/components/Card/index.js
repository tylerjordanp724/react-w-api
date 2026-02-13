import './card.scss';
import { useState, useCallback } from 'react';
import Button from '../Button';
import Toast from '../Toast';
import Form from '../Form';

const TOAST_DISMISS_TIMEOUT = 3000;

const Card = ({title, body, img}) => {
    const [showForm, setShowForm] = useState(false);
    const [valid, setValid] = useState(false);

    const handleValidation = useCallback(() => {
        setValid(true);
        setShowForm(false);

        setTimeout(() => {
            setValid(false);
        }, TOAST_DISMISS_TIMEOUT);
    }, []);
    
    return (
        <div className="card">
            <div className="card__inner">
                <div className="card__top">
                    {valid && (
                        <Toast 
                            type="success" 
                            text="Your form was submitted successfully!"
                        />)
                    }
                    <h1>{title}</h1>
                    {img && (
                        <div className="card__img">
                            <img src={img} alt={`${title} photo`} />
                        </div>
                    )}
                    <p>{body}</p>
                    {showForm && (
                        <Form 
                            isVisible={() => {
                                setShowForm(false);
                            }}
                            isValid={handleValidation}
                        />
                    )}
                </div>
                <div className="card__bottom">
                    {!showForm && (<Button type="button" text="Click here" onClick={() => setShowForm(true)}/>)}
                </div>
            </div>
        </div>
    );

}

export default Card;