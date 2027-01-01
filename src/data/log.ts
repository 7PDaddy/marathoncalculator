// Training log: quick dated updates, newest first. Shown on /journal/ with no
// page of their own. Longer write-ups still go in journal.ts as full pages.
// Each string in text is one paragraph (plain text, no HTML).
export interface LogEntry { date: string; iso: string; label?: string; text: string[]; }

export const log: LogEntry[] = [
  { date: 'January 1, 2027', iso: '2027-01-01', label: 'Deferring Vegas', text: [
    "I'm deferring the Las Vegas Marathon. It's on my to-do list, and the deadline to defer is January 3. I was already leaning that way, based on how poor of shape I feel I'm in.",
    "The deciding factor is new work starting days before the race. It's a lot to balance, and it's too stressful.",
    "I'm not sure which race is next. I hope to run one in 2027. February in Mesa? Probably not. And I definitely don't want to wait a full year for Vegas in 2028. Wait for the update.",
  ] },
  { date: 'December 28, 2026', iso: '2026-12-28', label: 'Vegas check-in', text: [
    "I'm about 50/50 on running the Las Vegas Marathon on January 10. Holiday training has been really, really tough, and I have almost no motivation to get out there.",
    "I ran the half marathon on December 20 at about 70% capacity, since I had a party the day before. Then the next week was horrible.",
    "Tomorrow I'm going to check the refund or delay policy.",
  ] },
  { date: 'December 7, 2026', iso: '2026-12-07', label: '6 miles', text: [
    'I got off fast, but by mile 1 I was at a 9:15. I was feeling slow and defeated, and mentally I gave up. I started thinking the best I can do for the marathon is 9:45 to 10:00 per mile. That would be a 4:15:38 to 4:22:11 marathon.',
    'By the end I was feeling better, and I finished at my goal of sub 9:00 with an 8:59 average for the 6 miles. It made me feel a little more confident, but I still need some wins.',
  ] },
];
