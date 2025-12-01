import dayjs from 'dayjs';

export type Point = { t: number; y: number };

export function generateInitialData(points = 120): Point[] {
  const now = dayjs();
  let price = 15000;
  const res: Point[] = [];
  for (let i = points - 1; i >= 0; i--) {
    price += (Math.random() - 0.45) * 20;
    res.push({ t: now.subtract(i, 'second').valueOf(), y: Number(price.toFixed(2)) });
  }
  return res;
}
