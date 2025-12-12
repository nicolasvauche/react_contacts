type ErrorTextProps = {
  message?: string;
};

function ErrorText({ message }: ErrorTextProps) {
  if (!message) return null;

  return <p className="mt-1 text-xs text-red-600">{message}</p>;
}

export default ErrorText;
