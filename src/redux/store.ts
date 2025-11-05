import { combineReducers, configureStore, Reducer } from '@reduxjs/toolkit';
import { RootState } from '@reduxjs/toolkit/query';
import logger from 'redux-logger';
import authSlice from './slices/authSlice';

const appReducer = combineReducers({
    authReducer: authSlice.reducer
})

const rootReducer: Reducer = (state: RootState, action) => {
  if (action.type === 'resetRedux/resetReduxState') {
    state = undefined;
  }
  return appReducer(state, action);
};


export const store = configureStore({
  reducer: rootReducer,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      immutableCheck: false,
      serializableCheck: false,
    }).concat(logger),

});



// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof appReducer>;

// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch;

