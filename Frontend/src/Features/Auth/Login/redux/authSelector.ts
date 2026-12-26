import type { RootState } from "../../../../Store/store";

export const selectLogin = (state: RootState) => state.login;

export const selectLoading = (state: RootState) =>
  state.login.loading;

export const selectUser = (state: RootState) =>
  state.login.user;

export const selectError = (state: RootState) =>
  state.login.error;

export const selectIsAuthenticated = (state: RootState) =>
  state.login.success;