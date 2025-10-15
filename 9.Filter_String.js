function filterStrings(arr) {
  let result = [];

  for (let item of arr) {
    if (typeof item === "string") {
      result.push(item);
    }
  }

  return result;
}
console.log(filterStrings([1, "apple", true, "banana"])); 
