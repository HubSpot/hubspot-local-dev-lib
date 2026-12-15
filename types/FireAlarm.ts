export type FireAlarm = {
  id: number;
  title: string;
  message: string;
  urlRegexPattern: string | null;
  querySelector: string | null;
  severity: string;
  createdAt: number;
};

export type FetchFireAlarmsResponse = {
  type: string;
  data: {
    alarms: Array<
      Omit<FireAlarm, 'urlRegexPattern' | 'querySelector'> & {
        urlRegexPattern?: string | null;
        querySelector?: string | null;
      }
    >;
  };
  correlationId: string;
};
