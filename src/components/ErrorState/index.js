const ErrorState = ({ message }) => (
  <div className="error-state">
    <p>Unable to load media. {message}</p>
  </div>
);

export default ErrorState;
