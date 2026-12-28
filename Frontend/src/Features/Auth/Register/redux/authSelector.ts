import type { RootState } from "../../../../Store/store";

export const selectAuth = (state: RootState) => state.auth;

export const selectLoading = (state: RootState) => state.auth.loading;

export const selectUser = (state: RootState) => state.auth.user;

export const selectError = (state: RootState) => state.auth.error;
