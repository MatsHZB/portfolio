export interface TrackRoute {
  path: string
  trainLength: number
  startPosition: number
  duration: number
  isReversed: boolean
}

const stations = [-120, 210, 470, 730, 990, 1250, 1720]
const laneSpacing = 76
const firstLane = 6

const lanesPerRoute = [
  [0, 0, 1, 1, 0, 0],
  [2, 2, 2, 3, 3, 2],
  [3, 3, 4, 4, 4, 4],
  [4, 5, 5, 5, 6, 6],
  [6, 6, 6, 7, 7, 7],
  [7, 7, 8, 8, 8, 9],
  [8, 9, 9, 9, 9, 8],
  [10, 10, 10, 11, 10, 10],
  [11, 11, 12, 12, 12, 11],
  [13, 13, 13, 13, 13, 13],
  [1, 1, 0, 0, 1, 1],
  [5, 4, 3, 2, 2, 3],
  [9, 8, 7, 6, 5, 5],
  [12, 12, 11, 10, 11, 12],
]

const timetable = [
  { trainLength: 150, startPosition: 0.62, duration: 9 },
  { trainLength: 220, startPosition: 0.3, duration: 7 },
  { trainLength: 110, startPosition: 0.78, duration: 11 },
  { trainLength: 190, startPosition: 0.48, duration: 8 },
  { trainLength: 130, startPosition: 0.12, duration: 10 },
] as const

function lanePosition(lane: number): number {
  return firstLane + lane * laneSpacing
}

function routePath(lanes: number[]): string {
  return lanes.reduce((path, lane, index) => {
    const from = stations[index] ?? 0
    const to = stations[index + 1] ?? 0
    const height = lanePosition(lane)
    if (index === 0) return `M${from} ${height}H${to - 70}`

    const previousHeight = lanePosition(lanes[index - 1] ?? lane)
    const curve =
      previousHeight === height
        ? ''
        : `C${from + 10} ${previousHeight} ${from - 10} ${height} ${from + 70} ${height}`
    return `${path}${curve}H${to - 70}`
  }, '')
}

export const trackRoutes: TrackRoute[] = lanesPerRoute.map((lanes, index) => ({
  path: routePath(lanes),
  ...(timetable[index % timetable.length] ?? timetable[0]),
  isReversed: index % 3 === 1,
}))
