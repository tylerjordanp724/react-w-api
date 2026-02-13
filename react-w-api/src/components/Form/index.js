import { useState } from 'react';
import './form.scss';
import Button from '../Button';

const fields = [
  { id: 'firstName', label: 'First Name', required: true },
  { id: 'lastName', label: 'Last Name', required: true },
];

const Form = ({ isVisible, isValid }) => {
  const [values, setValues] = useState({
    firstName: '',
    lastName: '',
  });

  const [errors, setErrors] = useState({});

  const handleChange = (field, value) => {
    setValues(prev => ({
      ...prev,
      [field]: value,
    }));

    // Clear error as user types
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: undefined,
      }));
    }
  };

  const handleBlur = (field) => {
    if (!values[field].trim()) {
      setErrors(prev => ({
        ...prev,
        [field]: 'This field is required',
      }));
    }
  };

  const validate = () => {
    const newErrors = {};

    fields.forEach(field => {
      if (field.required && !values[field.id].trim()) {
        newErrors[field.id] = 'This field is required';
      }
    });

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const isFormValid = validate();

    if (!isFormValid) return;

    isValid(true);
  };

  return (
    <form className="form" noValidate onSubmit={handleSubmit}>
      <div className="form__inner">
        {fields.map(field => {
          const errorMessage = errors[field.id];
          const hasError = Boolean(errorMessage);

          return (
            <div className="form__row" key={field.id}>
              <label htmlFor={field.id} className="form__label">
                {field.label}
              </label>
              <input
                id={field.id}
                name={field.id}
                type="text"
                value={values[field.id]}
                onChange={(e) => handleChange(field.id, e.target.value)}
                onBlur={() => handleBlur(field.id)}
                aria-invalid={hasError}
                aria-describedby={hasError ? `${field.id}-error` : undefined}
                className={`form__input ${hasError ? 'error' : ''}`}
              />
              {hasError && (
                <div
                  id={`${field.id}-error`}
                  className="form-error"
                  role="alert"
                >
                  {errorMessage}
                </div>
              )}
            </div>
          );
        })}

        <div className="form__row">
          <div className="btn-group">
            <Button type="submit" text="Submit" />
            <Button
              text="Cancel"
              onClick={isVisible}
              className="btn--secondary"
            />
          </div>
        </div>
      </div>
    </form>
  );
};

export default Form;
