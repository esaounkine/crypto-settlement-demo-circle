export const DateTime = ({ value }) => {
  const currentDate = new Date().toISOString().slice(0, 10);

  const [date, _time] = value.split('T');
  const time = (_time ?? '').slice(0, 8);
  return _time
    ? <div>
      {date === currentDate
        ? time
        : `${date} ${time}`}
    </div>
    : <div>{date}</div>;
};