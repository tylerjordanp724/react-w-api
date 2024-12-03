import './card.scss';
import { useEffect, useState } from 'react';
import Button from '../Button';
import Form from '../Form';
const Card = ({title, body}) => {
    const [showForm, setShowForm] = useState(false);
    const [isValid, setIsValid] = useState(false);

    return (
        <div className="card">
            <div className="card__inner">
                <div className="card__top">
                    <h1>{title}</h1>
                    <p>{body}</p>
                    {showForm && (
                        <Form 
                            isVisible={() => {
                                setShowForm(false);
                            }}
                            isValid={isValid}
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