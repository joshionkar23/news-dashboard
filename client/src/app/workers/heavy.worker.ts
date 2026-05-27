/// <reference lib="webworker" />

export interface SortMessage {
  action: 'sort';
  data: number[];
}

addEventListener('message', (event: MessageEvent<SortMessage>) => {
  const { action, data } = event.data;
  if (action === 'sort') {
    const sorted = [...data].sort((a, b) => a - b);
    postMessage({ sorted, length: sorted.length });
  }
});
