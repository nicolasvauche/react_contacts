type ConfirmDeleteButtonProps = {
  label?: string;
  confirmMessage: string;
  onConfirm: () => void;
};

function ConfirmDeleteButton({
  label = 'Supprimer',
  confirmMessage,
  onConfirm,
}: ConfirmDeleteButtonProps) {
  return (
    <button
      type="button"
      onClick={() => {
        if (window.confirm(confirmMessage)) onConfirm();
      }}
      className="text-red-600 hover:text-red-700 hover:underline"
    >
      {label}
    </button>
  );
}

export default ConfirmDeleteButton;
