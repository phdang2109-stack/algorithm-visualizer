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

// Kiểm thử thuật toán bằng Node.js
if (typeof process !== "undefined" && process.argv[2]) {
    const arr = process.argv[2].split(",").map(Number);
    const target = Number(process.argv[3]);

    const result = binarySearch(arr, target);

    console.log("Mang:", arr);
    console.log("Gia tri can tim:", target);

    if (result !== -1) {
        console.log("Tim thay tai vi tri:", result + 1);
    } else {
        console.log("Khong tim thay");
    }
}