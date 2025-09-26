export interface IUserTemplate {
    id: string
    name: string
}

export interface TLdapInfo {
    samaccountname: string
    displayname: string
    company: string
    mail: string
    department: string
    title: string
    telephoneNumber: string
}

export interface IRAPI<T>{
  findAll(): void;
  findOne(id: string): void;
  create(prarms: T): void;
}

export interface IReqUser {
  id: string;
  login: string;
  grId: string;
  rights: Array<string>;
}