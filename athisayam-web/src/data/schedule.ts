export interface Schedule {
  season: string;
  period: string;
  hours: string;
  notes?: string;
}

export const schedules: Schedule[] = [
  {
    season: 'High Season',
    period: 'June – August',
    hours: '10:00 – 18:30',
  },
  {
    season: 'Low Season',
    period: 'May, September, October',
    hours: '10:30 – 17:30',
  },
  {
    season: 'Regular Season',
    period: 'All other months',
    hours: '10:30 – 17:30',
    notes: 'Please check for local holidays.'
  }
];

export const snackBarHours = '11:00 – 17:00';
export const weatherPolicy = 'In case of extreme weather conditions, some rides may be temporarily closed for safety.';
