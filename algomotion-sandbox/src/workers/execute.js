// Runs in a disposable worker so long loops can be stopped by the UI.
self.onmessage = ({ data }) => {
  const steps = [];
  const step = (array, indices = [], status = 'waiting', message = '', range = null, sortedCount = 0) => {
    if (steps.length >= 1500) throw new Error('Vượt giới hạn 1.500 bước.');
    if (!Array.isArray(array) || array.length > 50 || array.some(n => !Number.isFinite(n) || Math.abs(n) > 1e9))
      throw new Error('step cần một mảng tối đa 50 số trong khoảng ±1 tỷ.');
    const validIndex = i => Number.isInteger(i) && i >= 0 && i < array.length;
    if (!Array.isArray(indices) || indices.some(i => !validIndex(i))) throw new Error('Chỉ số step không hợp lệ.');
    if (!['waiting', 'comparing', 'swapping', 'sorted', 'done', 'found', 'missing'].includes(status))
      throw new Error('Trạng thái step không hợp lệ.');
    steps.push({ array: [...array], indices: [...indices], status, message: String(message).slice(0, 300),
      range: Array.isArray(range) && range.length === 2 && range.every(validIndex) ? [...range] : null,
      sortedCount: Number.isInteger(sortedCount) ? Math.max(0, Math.min(array.length, sortedCount)) : 0 });
  };
  try {
    // Code is supplied by the learner. Only run code you trust.
    const factory = new Function('"use strict";\n' + data.code + '\n;return typeof solve === "function" ? solve : null;');
    const solve = factory();
    if (!solve) throw new Error('Hãy khai báo function solve(array, target, step).');
    const result = solve([...data.array], data.target, step);
    if (result && typeof result.then === 'function') throw new Error('Dùng hàm solve đồng bộ.');
    if (!steps.length) {
      const arr = Array.isArray(result) ? result : data.array;
      step(arr, [], 'waiting', 'Đã chạy. Gọi step để ghi lại từng bước.');
    }
    let output;
    try { output = JSON.stringify(result) ?? 'undefined'; }
    catch { output = String(result); }
    self.postMessage({ steps, output: output.slice(0, 1000) });
  } catch (error) {
    self.postMessage({ error: String(error.message || error).slice(0, 500) });
  }
};
