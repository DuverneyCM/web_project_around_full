import { useCallback, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import CurrentUserContext from "./CurrentUserContext";
import api from "../utils/api";
import type { CurrentUserContextType } from "../interfaces/CurrentUserContextType";
import type {
  AvatarFormValues,
  ProfileFormValues,
  UserData,
} from "../interfaces/UserData";

type CurrentUserProviderProps = {
  children: ReactNode;
  onClosePopup: () => void;
};

export function CurrentUserProvider({
  children,
  onClosePopup,
}: CurrentUserProviderProps) {
  const [currentUser, setCurrentUser] = useState<UserData | null>(null);

  useEffect(() => {
    api.getUserInfo()
      .then(setCurrentUser)
      .catch((error) => console.error(error));
  }, []);

  const handleUpdateUser = useCallback(async (data: ProfileFormValues) => {
    try {
      const userData = await api.setUserInfo({
        name: data.title,
        about: data.description,
      });
      setCurrentUser(userData);
      onClosePopup();
    } catch (error) {
      console.error(error);
    }
  }, [onClosePopup]);

  const handleUpdateAvatar = useCallback(async (data: AvatarFormValues) => {
    try {
      const userData = await api.setAvatar(data);
      setCurrentUser(userData);
      onClosePopup();
    } catch (error) {
      console.error(error);
    }
  }, [onClosePopup]);

  const CurrentUserContextValue = useMemo<CurrentUserContextType>(() => ({
    currentUser,
    handleUpdateUser,
    handleUpdateAvatar,
  }), [currentUser, handleUpdateUser, handleUpdateAvatar]);

  return (
    <CurrentUserContext.Provider value={CurrentUserContextValue}>
      {children}
    </CurrentUserContext.Provider>
  );
}
