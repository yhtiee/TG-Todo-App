import { Assignee } from "./assignee-type";

export enum PriorityEnum {
  Urgent = 'Urgent',
  Important = 'Important',
  Medium = 'Medium',
  Low = "Low"
}

export enum StatusEnum {
  ToDo = 'To Do',
  InProgress = 'In Progress',
  Complete = 'Complete',
}

export interface TodoItem {
  id: string;
  name: string;
  dates: string;
  assignees: Assignee[];
  priority: string;
  status: string;
  description: string;
}