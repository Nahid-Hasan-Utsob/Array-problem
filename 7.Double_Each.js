function doubleArray(arr) {
  let result = [];

  for (let num of arr) {
    result.push(num * 2);
  }

  return result;
}

console.log(doubleArray([1, 5, 7])); 
