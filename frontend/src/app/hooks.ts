// app/hooks.ts
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "./store";

// allows us to use unwrap() on the output of the dispatch call (it just returns the action, with the payload being the data returned the thunk inside "createAsyncThunk" ), as "useAppDispatch" understands that the store can also dispatch a thunk
// without unwrap(), it would just return the action back, and not throw if there was an error
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();
