let arr = [7, 5, 3, 7, 3, 2, 8, 9, 21];

function quickssort(arr) {
    if (arr.length <= 1) {
        return arr;
    }

    let left = [];
    let right = [];

    let pivote = arr[arr.length - 1];

    for (let i = 0; i < arr.length - 1; i++) {
        if (arr[i] < pivote) {
            left.push(arr[i]);
        } else {
            right.push(arr[i]);
        }
    }

    return [...quickssort(left), pivote, ...quickssort(right)];
}

console.log(quickssort(arr));