type BirthdayCellProps = {
  date?: string;
};

function isBirthdayToday(date?: string) {
  if (!date) return false;
  const t = new Date();
  const d = new Date(date);
  return d.getDate() === t.getDate() && d.getMonth() === t.getMonth();
}

function getAge(date?: string) {
  if (!date) return null;
  const d = new Date(date);
  const t = new Date();
  let age = t.getFullYear() - d.getFullYear();
  const notYet =
    t.getMonth() < d.getMonth() ||
    (t.getMonth() === d.getMonth() && t.getDate() < d.getDate());
  if (notYet) age -= 1;
  return age;
}

function BirthdayCell({ date }: BirthdayCellProps) {
  const birthdayToday = isBirthdayToday(date);
  const age = getAge(date);

  return (
    <div className="flex items-center gap-1">
      <span>{date}</span>
      {birthdayToday && (
        <>
          <span className="ml-1">🎂</span>
          {age !== null && <span className="text-pink-600 font-semibold">({age} ans)</span>}
        </>
      )}
    </div>
  );
}

export default BirthdayCell;
