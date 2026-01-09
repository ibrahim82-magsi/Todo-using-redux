import { configureStore } from "@reduxjs/toolkit";
import todoReducer from "../todoslice"
export const store = configureStore({
    reducer: todoReducer
});


// useSelector  = Redux se value mangane ke lie use krna
// useDispatch  = Redux ko value bhejne ke lie use krna