import { baseUrl_Production, userName, password } from './Config';
import axios, { AxiosError, AxiosResponse } from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import RNRestart from 'react-native-restart';
import {
  AuthToken,
  GenerateToken,
} from '../screens/walkthrough/WalkThoughInterface';
import ApiNames from '../constants/ApiNames';
import Toast from 'react-native-simple-toast';

axios.interceptors.response.use(
  response => response,
  async error => {
    try {
      const requestUrl = error?.config?.url || '';

      if (
        requestUrl.includes('api/checkSession') ||
        requestUrl.includes('api/authenticate')
      ) {
        return Promise.reject(error);
      }
      console.warn('error intercepted', error);
      const status = error.response ? error.response.status : null;

      if (status === 401) {
        Toast.show('Your session has been expired.', Toast.LONG);
        global.sessionId = '';
        await AsyncStorage.removeItem('user_id');
        await AsyncStorage.removeItem('msisdn');
        await AsyncStorage.removeItem('sessionId');
        RNRestart.restart();
        await new Promise(() => {});
      }

      return Promise.reject(error);
    } catch (e) {
      console.warn('err in interceptor', e);
      return Promise.reject(error);
    }
  },
);

export const axiosGet = async <T>(
  apiName: string,
  data?: Record<string, any> | FormData,
): Promise<T> => {
  try {
    const headers: Record<string, string> = {
      Authorization: `Bearer ${(global as any).authToken}`,
      sessionid: global?.sessionId,
    };

    let url = `${baseUrl_Production}${apiName}`;

    if (data instanceof FormData) {
      headers['Content-Type'] = 'multipart/form-data';
    } else {
      headers['Content-Type'] = 'application/json';
    }

    if (apiName.includes('/he')) {
      headers['x-api-auth'] = '0vyM47sd4320gfg41v9R6';
      url = `http://jobup.mobi${apiName}`;
    } else if (apiName.includes('/jcms')) {
      headers['x-api-auth'] = '0vyM47sd4320gfg41v9R6';
      url = `https://jobup.mobi${apiName}`;
    }

    console.log('url------->', url);

    const response: AxiosResponse<T> = await axios.get(url, {
      headers,
    });

    console.log('Repsone :::::::::::;', response);

    return response.data;

    // if (apiName.includes('/he')) {
    //   console.log('he api called');
    //   console.log(`http://jobup.mobi/server/jazz-rozgar/public/${apiName}`);

    //   const response: AxiosResponse<T> = await axios.get(
    //     `http://jobup.mobi/server/jazz-rozgar/public/${apiName}`,
    //     {
    //       headers,
    //     },
    //   );
    //   console.log('Repsone :::::::::::;', response);

    //   return response.data;
    // } else {
    //   console.log(`${baseUrl_Production}${apiName}`);

    //   const response: AxiosResponse<T> = await axios.get(
    //     `${baseUrl_Production}${apiName}`,
    //     {
    //       headers,
    //     },
    //   );

    //   console.log('Repsone :::::::::::;', response);

    //   return response.data;
    // }
  } catch (error) {
    throw error;
  }

  //

  // if (apiName.includes('he')) {
  //   console.log('HE call');
  //   try {
  //     const headers: Record<string, string> = {
  //       Authorization: `Bearer ${(global as any).authToken}`,
  //       session_id: global?.sessionId,
  //     };

  //     if (data instanceof FormData) {
  //       headers['Content-Type'] = 'multipart/form-data';
  //     } else {
  //       headers['Content-Type'] = 'application/json';
  //     }

  //     console.log('cehck headers  in he ::::::::::::::;', headers);

  //     console.log('he api called');
  //     const response: AxiosResponse<T> = await axios.get(
  //       `http://jobup.mobi/server/jazz-rozgar/public/${apiName}`,
  //       {
  //         headers,
  //       },
  //     );
  //     console.log('Repsone :::::::::::;', response);

  //     return response.data;
  //   } catch (error) {
  //     throw error;
  //   }
  // } else {
  //   try {
  //     const headers: Record<string, string> = {
  //       Authorization: `Bearer ${(global as any).authToken}`,
  //       sessionid: global.sessionId,
  //     };

  //     if (data instanceof FormData) {
  //       headers['Content-Type'] = 'multipart/form-data';
  //     } else {
  //       headers['Content-Type'] = 'application/json';
  //     }

  //     const response: AxiosResponse<T> = await axios.get(
  //       `${baseUrl_Production}${apiName}`,
  //       {
  //         headers,
  //       },
  //     );

  //     return response.data;
  //   } catch (error) {
  //     throw error;
  //   }
  // }
};

export const axiosPost = async <T>(
  apiName: string,
  data: Record<string, any> | FormData,
): Promise<T> => {
  console.log(`${baseUrl_Production}${apiName}`);
  console.log(`data =>>>>>>>>>>>>>>`, data);

  try {
    const headers: Record<string, string> = {
      Authorization: `Bearer ${(global as any).authToken}`,
      sessionid: global.sessionId,
    };

    if (data instanceof FormData) {
      // If data is FormData, set Content-Type to 'multipart/form-data'
      headers['Content-Type'] = 'multipart/form-data';
    } else {
      // Default to 'application/json' for other data types
      headers['Content-Type'] = 'application/json';
    }

    console.log('cehck headers ::::::::::::::;', headers);

    const response: AxiosResponse<T> = await axios.post(
      `${baseUrl_Production}${apiName}`,

      data,
      {
        headers,
        validateStatus: () => true,
      },
    );
    // console.warn('response', response);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const axiosDelete = async <T>(
  apiName: string,
  data?: Record<string, any> | FormData,
): Promise<T> => {
  console.log(`${baseUrl_Production}${apiName}`);
  // initializeToken()
  // let token = await AsyncStorage.getItem('AuthToken');
  // if (token === null) {
  //   authenticateToken();
  // }

  try {
    const headers: Record<string, string> = {
      Authorization: `Bearer ${(global as any).authToken}`,
      sessionid: global.sessionId,
    };

    if (data instanceof FormData) {
      // If data is FormData, set Content-Type to 'multipart/form-data'
      headers['Content-Type'] = 'multipart/form-data';
    } else {
      // Default to 'application/json' for other data types
      headers['Content-Type'] = 'application/json';
    }

    const response: AxiosResponse<T> = await axios.delete(
      `${baseUrl_Production}${apiName}`,
      {
        headers,
      },
    );

    return response.data;
  } catch (error) {
    throw error;
  }
};

const initializeToken = async () => {
  (global as any).authToken = null;
  let token = await AsyncStorage.getItem('AuthToken');
  if (token === null) {
    authenticateToken();
  } else {
    (global as any).authToken = token;
    const result = axiosGet<AuthToken>(ApiNames.authToken);
    const status: number = (await result).status;
    if (status === 200) {
      // getCityList();
      console.warn('Valid');
    } else {
      authenticateToken();
    }
    //checkToken();
  }
};

const authenticateToken = async (): Promise<void> => {
  const formData = new FormData();
  formData.append('username', userName);
  formData.append('password', password);
  try {
    const result = axiosPost<GenerateToken>(ApiNames.generateToken, formData);
    const status: number = (await result).status;
    const access_token = (await result).access_token;
    if (status === 200) {
      console.log(access_token);
      await AsyncStorage.setItem('AuthToken', access_token);
      (global as any).authToken = access_token;
    }
  } catch (error) {}
};
