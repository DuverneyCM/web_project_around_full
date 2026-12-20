export type CurrentUser = {
  _id: string,
  email: string,
  name: string,
  about: string,
  avatar: string
}
export type CurrentToken = {
  token: string;
  user: CurrentUser;
}
