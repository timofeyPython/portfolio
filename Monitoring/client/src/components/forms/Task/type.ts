/* eslint-disable @typescript-eslint/no-explicit-any */
import { ITasks } from "@store/tasks/type";

export interface IData {
  data: Array<ITasks>;
}

export interface IList {
  entry: ITasks;
  fn(id: string): void;
  i: number;
}

export interface ISelectTask {
  selectId: string;
  setShow: (show: boolean) => void;
}

export interface IGetTasks {
  start: Date;
  end: Date;
  grId: string;
  userId: string;
  active: boolean;
}

export interface IListsTask {
  grId: string;
  userId: string;
  change(id: string): void;
}

export interface ICreateTask {
  setShow: (show: boolean) => void;
  grId: string;
  userId: string;
  userName: string;
  createdUserId: string;
  createdUserName: string;
}

export interface ITask {
  grId: string;
  id: string;
  name: string;
  title: string;
  createdUserId: string;
  createdUserName: string;
}
