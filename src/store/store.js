import {applyMiddleware,compose ,createStore } from 'redux';
import{thunk} from'redux-thunk'
import rootRaducers from '../Reducer/index'
const reduxdivtool= window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__();
const store= createStore(
   rootRaducers ,
    compose(
        applyMiddleware(thunk),
       reduxdivtool
    )

)
export default store