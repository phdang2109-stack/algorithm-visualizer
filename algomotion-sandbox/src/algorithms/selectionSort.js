export function selectionSort(arr) {
    let n = arr.length;

    for (let i = 0; i < n - 1; i++) {
        let minIndex = i;

        for (let j = i + 1; j < n; j++) {
            if (arr[j] < arr[minIndex]) {
                minIndex = j;
            }
        }

        if (minIndex !== i) {
            [arr[i], arr[minIndex]] =
                [arr[minIndex], arr[i]];
        }
    }

    return arr;
}

export default selectionSort;
const arr = process.argv[2].split(",").map(Number);

console.log("Mảng ban đầu:", arr);
console.log("Mảng sau sắp xếp:", selectionSort(arr));