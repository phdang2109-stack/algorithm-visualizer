function solve(array, target, step) {
  const a = [...array];
  for (let i = 0; i < a.length; i++) {
    step(a, [i], 'comparing', 'So sánh với ' + target);
    if (a[i] === target) {
      step(a, [i], 'found', 'Tìm thấy ở chỉ số ' + i);
      return i;
    }
  }
  step(a, [], 'missing', 'Không tìm thấy.');
  return -1;
}
