export interface Poll {
  id: string;
  title: string;
  description: string;
  category: string;
  totalVotes: number;
  createdAt: string;
  endsAt: string;
  isActive: boolean;
  author: string;
  allowMultipleVotes: boolean;
  showResultsBeforeVoting: boolean;
  options: PollOption[];
}

export interface PollOption {
  id: string;
  text: string;
  votes: number;
  percentage: number;
}

export interface CreatePollData {
  title: string;
  description: string;
  category: string;
  startDate: string;
  endDate: string;
  options: string[];
  allowMultipleVotes: boolean;
  showResultsBeforeVoting: boolean;
  requireAuthentication: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

export interface Vote {
  id: string;
  pollId: string;
  userId: string;
  optionIds: string[];
  createdAt: string;
}

export interface PollStats {
  totalPolls: number;
  activePolls: number;
  totalVotes: number;
  draftPolls: number;
}
