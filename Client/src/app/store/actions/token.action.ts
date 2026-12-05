import { createAction, props } from "@ngrx/store";

export const addToken = createAction(
    '[Token] Add',
    props<{payload:string}>()
)

export const removeToken = createAction(
    '[Token] Remove'
)