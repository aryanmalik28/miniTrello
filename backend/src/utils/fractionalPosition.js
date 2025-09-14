exports.getFractionalPosition = (prev, next) => {
  if (prev === undefined) return 1000;
  if (next === undefined) return 1000000;
  return (prev + next) / 2;
};