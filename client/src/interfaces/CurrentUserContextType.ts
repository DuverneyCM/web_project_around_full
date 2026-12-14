import type {UserData, ProfileFormValues, AvatarFormValues} from "./UserData";

export interface CurrentUserContextType {
  currentUser: UserData | null;
  handleUpdateUser: (data: ProfileFormValues) => Promise<void>;
  handleUpdateAvatar: (data: AvatarFormValues) => Promise<void>;
};
