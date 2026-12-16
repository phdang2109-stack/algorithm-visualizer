function solve(array, target, step) {
  const a = [...array];
  function sort(low, high) {
    if (low >= high) return;
    const pivot = a[high];
    let i = low - 1;
    for (let j = low; j < high; j++) {
      step(a, [j, high], 'comparing', 'So sánh với pivot ' + pivot, [low, high]);
      if (a[j] <= pivot) {
        i++;
        if (i !== j) {
          [a[i], a[j]] = [a[j], a[i]];
          step(a, [i, j], 'swapping', 'Hoán đổi phần tử.', [low, high]);
        }
      }
    }
    [a[i + 1], a[high]] = [a[high], a[i + 1]];
    step(a, [i + 1], 'sorted', 'Pivot về đúng vị trí.', [low, high]);
    sort(low, i);
    sort(i + 2, high);
  }
  sort(0, a.length - 1);
  step(a, [], 'done', 'Sắp xếp hoàn tất.');
  return a;
}
