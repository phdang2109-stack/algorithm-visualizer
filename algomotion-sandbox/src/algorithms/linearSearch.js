import readline from "node:readline";

export function linearSearch(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) {
            return i;
        }
    }

    return -1;
}

export default linearSearch;

// Nhập dữ liệu từ bàn phím
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Nhap mang (cac so cach nhau boi dau phay): ", (input) => {
    const arr = input.split(",").map(Number);

    rl.question("Nhap gia tri can tim: ", (value) => {
        const target = Number(value);

        const result = linearSearch(arr, target);

        console.log("Mang ban dau:", arr);
        console.log("Gia tri can tim:", target);

        if (result !== -1) {
            console.log("Tim thay!");
            console.log("Tim thay tai vi tri:", result + 1);
        } else {
            console.log("Khong tim thay");
        }

        rl.close();
    });
});