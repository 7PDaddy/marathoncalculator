// The site's current year. Anything older is shown under "Archive" on /blog/
// and /journal/, and the footers use it for the copyright year.
// Each January, bump this one number.
export const CURRENT_YEAR = 2027;

// Year an item belongs to: an explicit year if set, else the year in its date.
export const yearOf = (date: string, year?: number) => year ?? Number(date.slice(-4));
