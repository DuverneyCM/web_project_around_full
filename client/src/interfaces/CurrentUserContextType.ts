import type {CardFormValues} from "./CardData.js";
import type {UserData, ProfileFormValues, AvatarFormValues} from "./UserData";

export interface CurrentUserContextType {
  currentUser: UserData | null;
  handleUpdateUser: (data: ProfileFormValues) => Promise<void>;
  handleUpdateAvatar: (data: AvatarFormValues) => Promise<void>;
  handleAddPlaceSubmit: (data: CardFormValues) => Promise<void>;
};