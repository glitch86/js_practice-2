const countChar = (str, char) => {
  let occurrence = 0;
  str
    .split("")
    .map((character) => (character === char ? (occurrence += 1) : occurrence));
  return occurrence;
};

console.log(countChar("banana", "a"));
