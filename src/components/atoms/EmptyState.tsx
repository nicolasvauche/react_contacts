type EmptyStateProps = {
  children: React.ReactNode;
};

function EmptyState({ children }: EmptyStateProps) {
  return <p className="p-4 text-center text-slate-500">{children}</p>;
}

export default EmptyState;
