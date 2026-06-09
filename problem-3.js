const palindromeChecker = (str) =>
  str.split("").reverse().join("") === str ? true : false;

console.log(palindromeChecker("racecar"));
console.log(palindromeChecker("hello"));
