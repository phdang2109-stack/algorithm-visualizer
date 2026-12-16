# AlgoMotion Sandbox

Môi trường thực hành JavaScript theo phần Sandbox trong báo cáo nhóm 8. Gồm Quick Sort, Selection Sort, Linear Search và Binary Search.

## Chạy trên Windows

Cài Node.js bản LTS tương thích Vite 7 (20.19+ hoặc 22.12+). Mở thư mục chứa package.json bằng VSCodium. Trong Terminal chạy

```sh
npm install
npm run dev
```

Mở địa chỉ Local được Vite hiển thị. Lần sau chỉ cần npm run dev.

## Sử dụng

Chọn mẫu, chỉnh sửa hàm solve(array, target, step), nhập dãy số và bấm Run Algorithm. Với tìm kiếm, nhập thêm số cần tìm. Binary Search tự sắp xếp dãy trước khi tìm, chỉ số trả về tính trên dãy đã sắp xếp và bắt đầu từ 0.

Hàm step(array, indices, status, message, range, sortedCount) lưu một bản sao của mảng. Các tham số từ range trở đi có thể bỏ qua. range là [left, right], sortedCount là số phần tử đầu đã xếp xong. Trạng thái gồm waiting, comparing, swapping, sorted, done, found, missing. Chỉ số bắt đầu từ 0. Hàm solve chạy đồng bộ và có thể trả về mảng hoặc chỉ số.

Mã chạy trong Web Worker, có giới hạn 3 giây và 1.500 bước. Worker giúp giao diện không bị treo khi lặp vô hạn, không phải ranh giới bảo mật cho mã độc. Chỉ chạy mã tin cậy. Đổi mẫu sẽ thay mã đang chỉnh sửa.

## Cấu trúc

- src/algorithms: bốn mẫu JavaScript có ghi bước.
- src/workers/execute.js: thực thi mã và kiểm tra bước.
- src/pages: giao diện Sandbox và CSS.
- src/App.jsx, src/main.jsx: điểm vào React.

Bản này tập trung vào Sandbox, có điều khiển chạy, tạm dừng, từng bước và tốc độ. Chưa tích hợp trang chủ, Race Mode, đa ngôn ngữ hoặc AI của toàn bộ dự án báo cáo.
