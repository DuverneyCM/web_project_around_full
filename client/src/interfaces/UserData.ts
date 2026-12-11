export interface UserData {
  _id: string;
  name: string;
  about: string;
  avatar: string;
};

export interface ProfileFormValues {
  title: string;
  description: string;
}

export interface AvatarFormValues {
  avatar: string;
}