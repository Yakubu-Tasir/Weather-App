function ErrorMessage({ message }) {
  return (
    <div className="bg-red-100 text-red-700 px-4 py-2 rounded-lg mt-4">
      {message}
    </div>
  );
}

export default ErrorMessage;
