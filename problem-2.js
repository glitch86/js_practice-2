const countVowels = (str) => {
  return str.match(/[aeiou]/gi).length;
};

console.log(countVowels("hello"));
console.log(countVowels("javaScript"));
