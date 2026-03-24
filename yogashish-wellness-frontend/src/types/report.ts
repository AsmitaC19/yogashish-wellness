export interface Admin {
  _id: string;
  name: string;
}

export interface AdminReport {
  _id: string;
  reportId: string;
  type: string;
  generatedBy?: Admin;
  generatedAt: string;
}

export interface Stats {
  [key: string]: {
    current: number;
    previous: number;
    change: number;
  };
}
