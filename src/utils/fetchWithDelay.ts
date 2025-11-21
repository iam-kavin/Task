const simulateDelay = (ms: number) =>
  new Promise((resolve) => {
    setTimeout(resolve, ms);
  });

export const fetchWithDelay = async <T>(path: string, delay = 600): Promise<T> => {
  await simulateDelay(delay);

  const response = await fetch(path);
  if (!response.ok) {
    throw new Error('Failed to load data. Please try again.');
  }

  return (await response.json()) as T;
};

