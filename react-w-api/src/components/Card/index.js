import './card.scss';
import { useState } from 'react';
import Button from '../Button';
import Toast from '../Toast';
import Form from '../Form';
const Card = ({title, body, img}) => {
    const [showForm, setShowForm] = useState(false);
    const [valid, setValid] = useState(false);

    const handleValidation = () => setValid(!valid);

    if(valid) {
        setTimeout(() => {
            window.location.reload();
        }, 1000);
    }
    
    return (
        <div className="card">
            <div className="card__inner">
                <div className="card__top">
                    {valid && (
                        <Toast 
                            type="positive" 
                            text="Your form was submitted successfully!"
                        />)
                    }
                    <h1>{title}</h1>
                    {img && (
                        <div className="card__img">
                            <img src={img} />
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
                    {!showForm && (<Button type text="Click here" onClick={() => setShowForm(!showForm)}/>)}
                </div>
            </div>
        </div>
    );

}

export default Card;