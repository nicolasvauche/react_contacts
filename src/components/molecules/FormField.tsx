import Label from '../atoms/Label';
import Input from '../atoms/Input';
import ErrorText from '../atoms/ErrorText';

type FormFieldProps = {
  id: string;
  label: string;
  required?: boolean;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur?: () => void;
  type?: string;
  error?: string;
};

function FormField({
  id,
  label,
  required,
  value,
  onChange,
  onBlur,
  type = 'text',
  error,
}: FormFieldProps) {
  return (
    <div>
      <Label htmlFor={id}>
        {label} {required && <span className="text-red-500">*</span>}
      </Label>

      <Input
        id={id}
        name={id}
        type={type}
        required={required}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        error={!!error}
      />

      <ErrorText message={error} />
    </div>
  );
}

export default FormField;
