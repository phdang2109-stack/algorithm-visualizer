function solve(array, target, step) {
  const a = [...array].sort((x, y) => x - y);
  let left = 0, right = a.length - 1;
  step(a, [], 'waiting', 'Sắp xếp dãy trước khi tìm.', [left, right]);
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    step(a, [mid], 'comparing', 'Kiểm tra giữa: ' + mid, [left, right]);
    if (a[mid] === target) {
      step(a, [mid], 'found', 'Tìm thấy ở chỉ số ' + mid, [left, right]);
      return mid;
    }
    if (a[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  step(a, [], 'missing', 'Không tìm thấy.');
  return -1;
}
