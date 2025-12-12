type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  error?: boolean;
};

function Input({ error, className = '', ...props }: InputProps) {
  const border = error ? 'border-red-400' : 'border-gray-300';

  return (
    <input
      {...props}
      className={`block w-full rounded-md border px-3 py-2 ${border} ${className}`}
    />
  );
}

export default Input;
