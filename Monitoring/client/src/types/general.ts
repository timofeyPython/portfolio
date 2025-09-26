export interface IClientApiOption<T> {
  method: "POST" | "GET" | "PUT" | "DELETE";
  path: string;
  parameters?: T;
  data?: T;
}

export interface IGetEmployee {
  id: string;
  name: string;
  login: string;
  grId: string;
}
