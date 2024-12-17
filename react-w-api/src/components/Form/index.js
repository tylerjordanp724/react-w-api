import { useState } from 'react';
import './form.scss';
import Button from '../Button';

const Form = ({isVisible, isValid}) => {
    const [fieldVal, setFieldVal] = useState('');
    const [showButtons, setShowButtons] = useState(true);
    const [showFields, setShowFields] =  useState(true);
    const [errorFlagged, setErrorFlagged] = useState(false);

    const fields = [
        {
            id: 'firstname',
            name: 'firstName',
            type: 'text',
            placeholder: '* First Name',
            required: true,
        },
        {
            id: 'lastname',
            name: 'lastName',
            type: 'text',
            placeholder: '* Last Name',
            required: true,
        },
    ];

    const validate = () => {
        if(fieldVal.length > 0) {
            isValid(true);
            setShowButtons(false);
            setShowFields(false);
        }
    }
    
    const checkFieldValues = (target) => {
        let errorDiv;
        const errorMessage = "Please fill out this field";

        if(target.required && target.value.length <= 0 ) {
            target.classList.add('error');
            errorDiv = target.nextElementSibling;
            setErrorFlagged(true);

            if(errorFlagged && errorDiv) {
                errorDiv.append(errorMessage);
                if (errorDiv.innerHTML = errorMessage) errorDiv = "";
            } 
            setFieldVal(target.value);
              
        } else {
            target.classList.remove('error');
        }

        setFieldVal(target.value);
    }

    return (
        <form 
        className="form" 
        noValidate 
        id="card-form" 
        onSubmit={(e) => {
            e.preventDefault();
            validate();
        }}>
            <div className="form__inner">
                {showFields && fields.map((field, i) => {
                    return (
                        <div className="form__row" key={`form-row-${i}`}>
                            <input
                                id={`field-${field.id}`}
                                form="card-form"
                                formNoValidate
                                type={field.type}
                                placeholder={field.placeholder}
                                required={field.required}
                                onBlur={(e) => {
                                    checkFieldValues(e.target);
                                }}
                                onBlurCapture={(e) => {
                                    checkFieldValues(e.target);
                                }}
                            />
                            {fieldVal.length <= 0 ? (<div className="form-error"></div>) : ('')}
                        </div>
                    );
                })}
                {showButtons && (
                    <div className="form__row">
                        <div className="btn-group">
                            <Button className="btn" type="submit" text="Submit"/>
                            <Button className="btn btn--secondary" text="Cancel" onClick={isVisible} />
                        </div>
                    </div>
                )}
            </div>
        </form>
    );
}

export default Form;