import { createAction, createActionGroup, props } from "@ngrx/store";
import { User } from "../../../models/user.model";

export const addUser = createAction(
    '[User] Add',
    props<{payload:User}>()
)

export const removeUser = createAction(
    '[User] Remove'
)