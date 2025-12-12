type LabelProps = {
  htmlFor: string;
  children: React.ReactNode;
};

function Label({ htmlFor, children }: LabelProps) {
  return (
    <label
      htmlFor={htmlFor}
      className="block text-sm font-medium text-slate-600 mb-1"
    >
      {children}
    </label>
  );
}

export default Label;
