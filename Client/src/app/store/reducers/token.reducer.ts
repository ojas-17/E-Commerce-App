import { createReducer, on } from "@ngrx/store";
import { addToken, removeToken } from "../actions/token.action";

const initialState:string = "";

export const tokenReducer = createReducer(
    initialState,
    on(addToken, (state, action) => {
        return action.payload
    }),
    on(removeToken, (state) => {
        return ""
    })
)