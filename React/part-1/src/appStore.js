import {configureStore} from '@reduxjs/toolkit';
import counterExampleReducer from './features/counterExampleSlice/slice';


// actions: we need it because whenever we want to dispatch any event in the component
// reducer: we need it for the connection with the actual store
export default configureStore({
    reducer:{
        counter: counterExampleReducer // now we have connected these reducer to our store
    }
})