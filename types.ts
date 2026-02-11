
export interface LandmarkDetails {
  name: string;
  description: string;
  history: string;
  facts: string[];
  groundingSources: Array<{
    title: string;
    uri: string;
  }>;
}

export enum AppState {
  IDLE = 'IDLE',
  SCANNING = 'SCANNING',
  FETCHING_DETAILS = 'FETCHING_DETAILS',
  DISPLAYING = 'DISPLAYING',
  ERROR = 'ERROR'
}
