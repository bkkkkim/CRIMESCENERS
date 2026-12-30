
/**
 * South Korean public holidays including substitute holidays (2025-2030).
 * 2027-2030 includes Labor Day (May 1) and Constitution Day (July 17)
 * per the amended Act on Public Holidays (공휴일에 관한 법률 / 관공서의 공휴일에 관한 규정).
 * Dates verified against KASI / Korea AeroSpace Administration (우주항공청 월력요항).
 */
const KOREAN_PUBLIC_HOLIDAYS = new Set<string>([
  // 2025
  '2025-01-01', // 신정
  '2025-01-28', '2025-01-29', '2025-01-30', // 설날 연휴
  '2025-03-01', '2025-03-03', // 삼일절 + 대체공휴일
  '2025-05-05', // 어린이날 / 부처님오신날
  '2025-06-06', // 현충일
  '2025-08-15', // 광복절
  '2025-10-03', // 개천절
  '2025-10-05', '2025-10-06', '2025-10-07', '2025-10-08', // 추석 연휴 + 대체공휴일
  '2025-10-09', // 한글날
  '2025-12-25', // 성탄절

  // 2026
  '2026-01-01', // 신정
  '2026-02-16', '2026-02-17', '2026-02-18', // 설날 연휴
  '2026-03-01', '2026-03-02', // 삼일절 + 대체공휴일
  '2026-05-01', // 노동절
  '2026-05-05', // 어린이날
  '2026-05-24', '2026-05-25', // 부처님오신날 + 대체공휴일
  '2026-06-06', '2026-06-08', // 현충일 + 대체공휴일
  '2026-07-17', // 제헌절
  '2026-08-15', '2026-08-17', // 광복절 + 대체공휴일
  '2026-09-24', '2026-09-25', '2026-09-26', '2026-09-28', // 추석 연휴 + 대체공휴일
  '2026-10-03', '2026-10-05', // 개천절 + 대체공휴일
  '2026-10-09', // 한글날
  '2026-12-25', // 성탄절

  // 2027 (우주항공청 2027년 월력요항 기준)
  '2027-01-01', // 신정 (금)
  '2027-02-06', '2027-02-07', '2027-02-08', '2027-02-09', // 설날 연휴 (토~월) + 대체공휴일 (화)
  '2027-03-01', // 삼일절 (월)
  '2027-05-01', '2027-05-03', // 노동절 (토) + 대체공휴일 (월)
  '2027-05-05', // 어린이날 (수)
  '2027-05-13', // 부처님오신날 (목)
  '2027-06-06', // 현충일 (일, 대체공휴일 미적용)
  '2027-07-17', '2027-07-19', // 제헌절 (토) + 대체공휴일 (월)
  '2027-08-15', '2027-08-16', // 광복절 (일) + 대체공휴일 (월)
  '2027-09-14', '2027-09-15', '2027-09-16', // 추석 연휴 (화~목)
  '2027-10-03', '2027-10-04', // 개천절 (일) + 대체공휴일 (월)
  '2027-10-09', '2027-10-11', // 한글날 (토) + 대체공휴일 (월)
  '2027-12-25', '2027-12-27', // 성탄절 (토) + 대체공휴일 (월)

  // 2028
  '2028-01-01', // 신정 (토)
  '2028-01-26', '2028-01-27', '2028-01-28', // 설날 연휴 (수~금)
  '2028-03-01', // 삼일절 (수)
  '2028-05-01', // 노동절 (월)
  '2028-05-02', // 부처님오신날 (화)
  '2028-05-05', // 어린이날 (금)
  '2028-06-06', // 현충일 (화)
  '2028-07-17', // 제헌절 (월)
  '2028-08-15', // 광복절 (화)
  '2028-10-02', '2028-10-03', '2028-10-04', '2028-10-05', // 추석 연휴 (월~수) + 개천절 중복 대체공휴일 (목)
  '2028-10-09', // 한글날 (월)
  '2028-12-25', // 성탄절 (월)

  // 2029
  '2029-01-01', // 신정 (월)
  '2029-02-12', '2029-02-13', '2029-02-14', // 설날 연휴 (월~수)
  '2029-03-01', // 삼일절 (목)
  '2029-05-01', // 노동절 (화)
  '2029-05-05', '2029-05-07', // 어린이날 (토) + 대체공휴일 (월)
  '2029-05-20', '2029-05-21', // 부처님오신날 (일) + 대체공휴일 (월)
  '2029-06-06', // 현충일 (수)
  '2029-07-17', // 제헌절 (화)
  '2029-08-15', // 광복절 (수)
  '2029-09-21', '2029-09-22', '2029-09-23', '2029-09-24', // 추석 연휴 (금~일) + 대체공휴일 (월)
  '2029-10-03', // 개천절 (수)
  '2029-10-09', // 한글날 (화)
  '2029-12-25', // 성탄절 (화)

  // 2030
  '2030-01-01', // 신정 (화)
  '2030-02-02', '2030-02-03', '2030-02-04', '2030-02-05', // 설날 연휴 (토~월) + 대체공휴일 (화)
  '2030-03-01', // 삼일절 (금)
  '2030-05-01', // 노동절 (수)
  '2030-05-05', '2030-05-06', // 어린이날 (일) + 대체공휴일 (월)
  '2030-05-09', // 부처님오신날 (목)
  '2030-06-06', // 현충일 (목)
  '2030-07-17', // 제헌절 (수)
  '2030-08-15', // 광복절 (목)
  '2030-09-11', '2030-09-12', '2030-09-13', // 추석 연휴 (수~금)
  '2030-10-03', // 개천절 (목)
  '2030-10-09', // 한글날 (수)
  '2030-12-25', // 성탄절 (수)
]);

const FIXED_SOLAR_HOLIDAYS: Array<{ month: number; day: number; hasSubstitute: boolean }> = [
  { month: 1, day: 1, hasSubstitute: false },  // 신정
  { month: 3, day: 1, hasSubstitute: true },   // 삼일절
  { month: 5, day: 1, hasSubstitute: true },   // 노동절
  { month: 5, day: 5, hasSubstitute: true },   // 어린이날
  { month: 6, day: 6, hasSubstitute: false },  // 현충일
  { month: 7, day: 17, hasSubstitute: true },  // 제헌절
  { month: 8, day: 15, hasSubstitute: true },  // 광복절
  { month: 10, day: 3, hasSubstitute: true },  // 개천절
  { month: 10, day: 9, hasSubstitute: true },  // 한글날
  { month: 12, day: 25, hasSubstitute: true }, // 성탄절
];

const formatDateKey = (year: number, month: number, day: number): string =>
  `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

const fixedHolidayCache = new Map<number, Set<string>>();

const getFixedSolarHolidaysForYear = (year: number): Set<string> => {
  const cached = fixedHolidayCache.get(year);
  if (cached) return cached;

  const set = new Set<string>();
  for (const h of FIXED_SOLAR_HOLIDAYS) {
    const dt = new Date(year, h.month - 1, h.day);
    set.add(formatDateKey(year, h.month, h.day));
    if (h.hasSubstitute) {
      const dow = dt.getDay();
      if (dow === 0 || dow === 6) {
        const next = new Date(dt);
        next.setDate(next.getDate() + (dow === 6 ? 2 : 1));
        while (set.has(formatDateKey(next.getFullYear(), next.getMonth() + 1, next.getDate())) || next.getDay() === 0 || next.getDay() === 6) {
          next.setDate(next.getDate() + 1);
        }
        set.add(formatDateKey(next.getFullYear(), next.getMonth() + 1, next.getDate()));
      }
    }
  }
  fixedHolidayCache.set(year, set);
  return set;
};

const toLocalDate = (input: Date | string): Date | null => {
  if (input instanceof Date) {
    return Number.isNaN(input.getTime()) ? null : input;
  }
  if (typeof input === 'string') {
    const match = input.trim().match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
    if (match) {
      const y = Number(match[1]);
      const m = Number(match[2]);
      const d = Number(match[3]);
      return new Date(y, m - 1, d);
    }
    const parsed = new Date(input);
    return Number.isNaN(parsed.getTime()) ? null : parsed;
  }
  return null;
};

/**
 * Checks if a given date is a weekend (Saturday or Sunday) or a Korean public holiday.
 * Accepts a Date object or a 'YYYY-MM-DD' string (parsed safely as local calendar date).
 */
export const isWeekendOrHoliday = (dateInput: Date | string): boolean => {
  const date = toLocalDate(dateInput);
  if (!date) return false;

  const day = date.getDay();
  if (day === 0 || day === 6) return true; // 0: Sunday, 6: Saturday

  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const dayOfMonth = date.getDate();
  const dateStr = formatDateKey(year, month, dayOfMonth);

  if (KOREAN_PUBLIC_HOLIDAYS.has(dateStr)) return true;

  // Fallback for years beyond 2030: fixed solar holidays + weekend substitute holidays
  if (year > 2030) {
    return getFixedSolarHolidaysForYear(year).has(dateStr);
  }

  return false;
};

