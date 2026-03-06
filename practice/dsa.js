function minMax(arr, min, max) {
  let maxNum = -Infinity;
  let minNum = Infinity;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > maxNum) {
      maxNum = arr[i];
    }

    if (arr[i] < minNum) {
      minNum = arr[i];
    }
  }

  console.log(minNum === min, maxNum === max);
}
minMax([1, 2, 3, 4, 5], 1, 5);
minMax([5, 4, 3, 2, 1], 1, 5);
minMax([-3, -5, 10, 8], -5, 10);
minMax([7], 7, 7);
minMax([100, 200, 50], 50, 200);

function linearSearch(arr, num, index) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === num) {
      console.log(arr[i] === num, i === index);
      break;
    }
  }
}

// linearSearch([1, 2, 3, 4, 5], 3, 2);
// linearSearch([10, 20, 30, 40], 10, 0);
// linearSearch([4, 8, 12, 16], 16, 3);
// linearSearch([5, 15, 25, 35], 20, -1);
// linearSearch([2, 2, 2, 2], 2, 0);
// linearSearch([-5, -10, -3, -1], -3, 2);
// linearSearch([-10, 0, 5, 20], 0, 1);
// linearSearch([7], 7, 0);
// linearSearch([7], 5, -1);
// linearSearch([100000, 500000, 999999], 999999, 2);
// linearSearch([1, 0, 3, 0], 0, 1);
// linearSearch([5, 7, 7, 7, 9], 7, 1);
