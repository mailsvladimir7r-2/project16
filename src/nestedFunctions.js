function createCounter(start = 0) {
  let count = start;

  return function () {
    count += 1;
    return count;
  };
}

function recursiveSum(n) {
  if (n === 0) {
    return 0;
  }
  return n + recursiveSum(n - 1);
}

export { createCounter, recursiveSum };






