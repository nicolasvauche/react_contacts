type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement>;

function Button({ className = '', ...props }: ButtonProps) {
  return (
    <button
      {...props}
      className={`w-full rounded-md bg-blue-500 py-3 text-white font-semibold hover:bg-blue-600 ${className}`}
    />
  );
}

export default Button;
