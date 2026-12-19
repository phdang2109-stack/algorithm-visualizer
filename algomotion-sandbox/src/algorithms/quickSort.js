import readline from "node:readline";

function partition(arr, low, high) {
    let pivot = arr[high];
    let i = low - 1;

    for (let j = low; j < high; j++) {
        if (arr[j] <= pivot) {
            i++;

            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
    }

    [arr[i + 1], arr[high]] =
        [arr[high], arr[i + 1]];

    return i + 1;
}

export function quickSort(
    arr,
    low = 0,
    high = arr.length - 1
) {
    if (low < high) {
        let pi = partition(arr, low, high);

        quickSort(arr, low, pi - 1);
        quickSort(arr, pi + 1, high);
    }

    return arr;
}

export default quickSort;

// Nhập dữ liệu từ bàn phím
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Nhap mang (cac so cach nhau boi dau phay): ", (input) => {
    const arr = input.split(",").map(Number);

    const sortedArr = quickSort([...arr]);

    console.log("Mang ban dau:", arr);
    console.log("Mang sau khi sap xep:", sortedArr);

    rl.close();
});