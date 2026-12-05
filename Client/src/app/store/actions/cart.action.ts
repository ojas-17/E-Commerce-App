import { createAction, props } from "@ngrx/store";
import { Product } from "../../../models/product.model";

export const addItem = createAction(
    '[Cart] Add',
    props<{payload:Product}>()
)

export const removeItem = createAction(
    '[Cart] Remove',
    props<{payload:Product}>()
)

export const clearCart = createAction(
    '[Cart] Clear'
)