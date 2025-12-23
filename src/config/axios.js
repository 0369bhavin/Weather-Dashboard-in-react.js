import axios from 'axios'
export const api = axios.create({
  baseURL: "https://api.openweathermap.org",
  timeout: 15000,
});

export const farrecastapi= axios.create({
  baseURL:'https://pro.openweathermap.org',
  timeout:15000,
})