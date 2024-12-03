import { useState } from 'react';
import './form.scss';
import Button from '../Button';

const Form = ({firstName, lastName, isVisible, isValid}) => {
    const [firstNameVal, setFirstNameVal] = useState(null);
    const [lastNameVal, setLastNameVal] = useState(null);
    const [valid, setValid] = useState(false);

    return (
        <form className="form">
            <div className="form__inner">
                <div className="form__row">
                    <input 
                        type="text" 
                        value={firstName} 
                        placeholder="* First Name" 
                        required 
                        onBlur={(e) => {
                            setFirstNameVal(e.target.value);
                        }}
                    />
                </div>
                <div className="form__row">
                    <input 
                        type="text" 
                        value={lastName} 
                        placeholder="* Last Name" 
                        required 
                        onBlur={(e) => {
                            setLastNameVal(e.target.value);
                        }}
                    />
                </div>
                <div className="form__row">
                    <div className="btn-group">
                        <Button className="btn" type="submit" text="Submit" onClick={(e) => {
                            e.preventDefault();
                            console.log(firstNameVal, lastNameVal);

                            if(!firstNameVal && !lastNameVal) {
                                if(firstNameVal === "" || lastNameVal === "") {
                                    alert('fill out fields!');
                                }
                            }
                        }}/>
                        <Button className="btn btn--secondary" text="Cancel" onClick={isVisible} />
                    </div>
                </div>
            </div>
        </form>
    );
}

export default Form;