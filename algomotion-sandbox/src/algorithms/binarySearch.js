import readline from "node:readline";

export function binarySearch(arr, target) {
    let left = 0;
    let right = arr.length - 1;

    while (left <= right) {
        let mid = Math.floor((left + right) / 2);

        if (arr[mid] === target) {
            return mid;
        }

        if (arr[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }

    return -1;
}

export default binarySearch;

// Nhập dữ liệu từ bàn phím
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Nhap mang (cac so cach nhau boi dau phay): ", (input) => {
    const arr = input.split(",").map(Number);

    // Tự động sắp xếp mảng tăng dần
    const sortedArr = [...arr].sort((a, b) => a - b);

    rl.question("Nhap gia tri can tim: ", (value) => {
        const target = Number(value);

        const result = binarySearch(sortedArr, target);

        console.log("Mang ban dau:", arr);
        console.log("Mang sau khi sap xep:", sortedArr);
        console.log("Gia tri can tim:", target);

        if (result !== -1) {
            console.log("Tim thay!");
            console.log("Vi tri trong mang da sap xep:", result + 1);
            console.log("Vi tri dau tien trong mang ban dau:", arr.indexOf(target) + 1);
        } else {
            console.log("Khong tim thay");
        }

        rl.close();
    });
});