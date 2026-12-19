export function linearSearch(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) {
            return i;
        }
    }

    return -1;
}

export default linearSearch;
const arr = process.argv[2].split(",").map(Number);
const target = Number(process.argv[3]);

const result = linearSearch(arr, target);

console.log("Mảng:", arr);
console.log("Giá trị cần tìm:", target);

if (result !== -1) {
    console.log("Tìm thấy tại vị trí:", result + 1);
} else {
    console.log("Không tìm thấy");
}