import { combineReducers } from 'redux';
import { watherReducer } from '../Reducer/watherRaducer';

const rootReducer = combineReducers({
  weather: watherReducer,
});

export default rootReducer;
