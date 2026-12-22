import { useCallback, useEffect, useMemo, useState } from "react";
import { useLocation, useParams } from "react-router-dom";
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
  const { pathname } = useLocation();
  const { id } = useParams<{ id: string }>();

  useEffect(() => {
    const isUserProfileRoute = id && (pathname === `/${id}` || pathname === `/user/${id}`);
    const request = isUserProfileRoute ? api.getUserById(id) : api.getUserInfo();
    request
      .then(setCurrentUser)
      .catch((error) => console.error(error));
  }, [pathname, id]);

  const handleUpdateUser = useCallback(async (data: ProfileFormValues) => {
      const userData = await api.setUserInfo({
        name: data.title,
        about: data.description,
      });
      setCurrentUser(userData);
      onClosePopup();
  }, [onClosePopup]);

  const handleUpdateAvatar = useCallback(async (data: AvatarFormValues) => {
      const userData = await api.setAvatar(data);
      setCurrentUser(userData);
      onClosePopup();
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
