import {FATCH_WATHER_PANDING,FATCH_CURRENT_SUCCESS,FATCH_FORCAST_SUCCESS,FATCH_WATHER_ERROR,SET_CITY} from '../constent/watherconstent'
import { api, farrecastapi } from "../../config/axios";
const API_KEY=import.meta.env.VITE_WEATHER_API_KEY;

export const fatchwatherpandding=()=>{
 return{
    type:FATCH_WATHER_PANDING,
     
 }
}
 export const fatchcurrentsuccess=(data)=>{
    return{
        type:FATCH_CURRENT_SUCCESS,
        payload:data
    }
 }

 export const fatchforcart=(data)=>{
    return{
      
       type: FATCH_FORCAST_SUCCESS,
       payload:data
    }
    
 }
  export const fatchwathererror=(error)=>{
    return{
        type:FATCH_WATHER_ERROR,
        payload:error
    }
  }
  export const setcity=(city)=>{
    return{
        type:SET_CITY,
        payload:city
    }
  }
 export const fetchwather=(city)=>{
   
   return async(dispatch)=>{

      dispatch(fatchwatherpandding())
      try{
    const currentwatherditle= await api(`/data/2.5/weather?q=${city}&appid=${API_KEY}`)
   
    const forcastdetails= await farrecastapi (`/data/2.5/forecast?q=${city}&appid=${API_KEY}`)
    dispatch(fatchcurrentsuccess(currentwatherditle.data))
    dispatch(fatchforcart(forcastdetails.data.list))
    console.log(forcastdetails.data.list)
   } catch(error){
       dispatch(fatchwathererror('something want wrrong'))
   }
   }
}
 