export type CurrentUser = {
  _id: string,
  email: string
}
export type CurrentToken = { 
  token: string; 
  user: CurrentUser 
}