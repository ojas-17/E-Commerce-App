import { createReducer, on } from "@ngrx/store";
import { User } from "../../../models/user.model";
import { addUser, removeUser } from "../actions/user.action";

const initialState:User = {
    id: "",
    firstName: "",
    lastName: "",
    userName: "",
    email: ""
};

export const userReducer = createReducer(
    initialState,
    on(addUser, (state, action) => {
        // console.log(action)
        // console.log(action.payload)
        return action.payload
    }),
    on(removeUser, (state) => {
        return {
            id: "",
            firstName: "",
            lastName: "",
            userName: "",
            email: ""
        }
    })
)