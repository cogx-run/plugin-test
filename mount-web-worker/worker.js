// Web Worker：分块统计素数并持续向主线程报告进度，验证页面主线程保持流畅。
self.onmessage = (event) => {
  const limit = Math.max(2, Math.min(5_000_000, Number(event.data && event.data.limit) || 300000));
  const chunk = 25000;
  let count = 0;
  let last = 0;
  let start = 2;
  while (start <= limit) {
    const end = Math.min(limit, start + chunk - 1);
    for (let n = start; n <= end; n += 1) {
      let prime = true;
      for (let d = 2; d * d <= n; d += 1) {
        if (n % d === 0) {
          prime = false;
          break;
        }
      }
      if (prime) {
        count += 1;
        last = n;
      }
    }
    self.postMessage({ type: "progress", done: end, limit, count, last });
    start = end + 1;
  }
  self.postMessage({ type: "done", count, last });
};
