
import readline from "node:readline";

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

// Nhập dữ liệu từ bàn phím
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Nhap mang (cac so cach nhau boi dau phay): ", (input) => {
    const arr = input.split(",").map(Number);

    console.log("Mang ban dau:", arr);
    console.log("Mang sau sap xep:", selectionSort(arr));

    rl.close();
});
