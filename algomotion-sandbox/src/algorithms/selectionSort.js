function solve(array, target, step) {
  const a = [...array];
  for (let i = 0; i < a.length - 1; i++) {
    let min = i;
    for (let j = i + 1; j < a.length; j++) {
      step(a, [min, j], 'comparing', 'Tìm phần tử nhỏ nhất.');
      if (a[j] < a[min]) min = j;
    }
    if (min !== i) {
      [a[i], a[min]] = [a[min], a[i]];
      step(a, [i, min], 'swapping', 'Hoán đổi phần tử.');
    }
    step(a, [], 'waiting', 'Đã xếp xong ' + (i + 1) + ' phần tử đầu.', null, i + 1);
  }
  step(a, [], 'done', 'Sắp xếp hoàn tất.');
  return a;
}
