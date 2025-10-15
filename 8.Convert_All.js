function toUpperCaseArray(arr) {
  let result = [];

  for (let name of arr) {
    result.push(name.toUpperCase());
  }

  return result;
}


console.log(toUpperCaseArray(["sabbir", "rakib", "tamim"]));