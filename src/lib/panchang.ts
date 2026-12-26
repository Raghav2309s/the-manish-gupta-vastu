export interface FestivalDate {
  dateIso: string;
}

export interface UpcomingFestival<T extends FestivalDate> {
  festival: T;
  diffDays: number;
}

export function findUpcomingFestival<T extends FestivalDate>(
  festivals: readonly T[],
  now: Date,
): UpcomingFestival<T> | null {
  if (!Number.isFinite(now.getTime())) return null;

  const istNow = new Date(now.getTime() + 330 * 60 * 1000);
  const todayIso = istNow.toISOString().slice(0, 10);
  const upcoming = festivals
    .map((festival) => {
      const target = new Date(`${festival.dateIso}T00:00:00+05:30`);
      if (!Number.isFinite(target.getTime())) return null;
      if (festival.dateIso === todayIso) {
        return { festival, diffDays: 0 };
      }
      return {
        festival,
        diffDays: Math.ceil((target.getTime() - now.getTime()) / 86400000),
      };
    })
    .filter((entry): entry is UpcomingFestival<T> => entry !== null)
    .sort((a, b) =>
      new Date(`${a.festival.dateIso}T00:00:00+05:30`).getTime() -
      new Date(`${b.festival.dateIso}T00:00:00+05:30`).getTime(),
    );

  return upcoming.find((entry) => entry.diffDays >= 0) ?? null;
}
