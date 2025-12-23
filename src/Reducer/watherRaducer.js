import {
  FATCH_WATHER_PANDING,
  FATCH_CURRENT_SUCCESS,
  FATCH_FORCAST_SUCCESS,
  FATCH_WATHER_ERROR,
  SET_CITY
} from '../store/constent/watherconstent';

const initialState = {
  city: 'mumbai',
  current: null,
  forecast: [],
  loading: false,
  error: null,
};

export const watherReducer = (state = initialState, action) => {

  if (action.type === FATCH_WATHER_PANDING) {
    return {
      ...state,
      loading: true,
      error: null,
    };
  }

  else if (action.type === FATCH_CURRENT_SUCCESS) {
    return {
      ...state,
      loading: false,
      current: action.payload,
    };
  }

  else if (action.type === FATCH_FORCAST_SUCCESS) {
    return {
      ...state,
      loading: false,
      forecast: action.payload, // ✅ correct spelling
    };
  }

  else if (action.type === FATCH_WATHER_ERROR) {
    return {
      ...state,
      loading: false,
      error: action.payload,
    };
  }

  else if (action.type === SET_CITY) {
    return {
      ...state,
      city: action.payload,
    };
  }

  else {
    return state;
  }
};
