export function range(startNumber: number, endNumber: number): number[] {
  const pages: number[] = [];

  for (let count = startNumber; count <= endNumber; count++) pages.push(count);
  return pages;
}
