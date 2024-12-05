import { useState, useEffect } from 'react';
import './form.scss';
import Button from '../Button';

const Form = ({firstName, lastName, isVisible, isValid}) => {
    const [firstNameVal, setFirstNameVal] = useState('');
    const [lastNameVal, setLastNameVal] = useState('');
    const [errorFlagged, setErrorFlagged] = useState(null);

    const validateForm = () => {
        if(firstNameVal.length > 0 && lastNameVal.length > 0) {
            isValid(true);
        }
    }

    let messageSent = false;
    const checkFieldValue = (target, callBack) => {
        const formError = target.nextElementSibling;
        const errorMessage = "Please fill out this field";
        

        if(target.required && target.value === "") {
            target.classList.add('error');
            if(messageSent === false) formError.append(errorMessage);
            //messageSent = true;
        } else {
            target.classList.remove('error');
            console.log(formError);
            if(formError && formError.innertHTML === errorMessage) formError.innertHTML = "";
            messageSent = false;
            return callBack;
        }
    }

    useEffect(() => {
        setErrorFlagged(false);
    }, []);
    
    return (
        <form 
        className="form" 
        noValidate 
        id="card-form" 
        onSubmit={(e) => {
            e.preventDefault();
            validateForm();
        }}>
            <div className="form__inner">
                <div className="form__row">
                    <input
                        form="card-form"
                        formNoValidate 
                        type="text" 
                        value={firstName} 
                        placeholder="* First Name" 
                        required
                        onFocus={(e) => {
                            console.log(e);
                        }} 
                        onChange={(e) => {
                            setFirstNameVal(e.target.value);
                            console.log(firstNameVal);
                        }}
                        onBlur={(e) => {
                            //checkFieldValue(e.target, setFirstNameVal(e.target.value))
                            //console.log('bye');
                        }}
                    />
                    {!firstNameVal.length ? (<div className="form-error"></div>) : ('')}
                </div>
                <div className="form__row">
                    <input
                        form="card-form"
                        formNoValidate  
                        type="text" 
                        value={lastName} 
                        placeholder="* Last Name" 
                        required 
                        onFocus={() => {
                            //console.log('hi')
                        }}
                        onBlur={(e) => {
                            //checkFieldValue(e.target, setLastNameVal(e.target.value))
                            //console.log('bye');
                        }}
                    />
                    {!lastNameVal.length ? (<div className="form-error"></div>) : ('')}
                </div>
                <div className="form__row">
                    <div className="btn-group">
                        <Button className="btn" type="submit" text="Submit"/>
                        <Button className="btn btn--secondary" text="Cancel" onClick={isVisible} />
                    </div>
                </div>
            </div>
        </form>
    );
}

export default Form;