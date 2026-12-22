import axios from 'axios';
import { BASE_URL } from './config';
import { tokenStorage } from '@state/storage';
import { useAuthStore } from '@state/authStore';
import { appAxios } from './apiInterceptors';

export const customerLogin = async (phone: string) => {
  try {
    const response = await axios.post(`${BASE_URL}/customer/login`, { phone });

    const { accessToken, refreshToken, customer } = response.data;

    tokenStorage.set('accessToken', accessToken);
    tokenStorage.set('refreshToken', refreshToken);

    const { setUser } = useAuthStore.getState();

    setUser(customer);

    return true;
  } catch (error) {
    console.log('Login Error ', error);
    return false;
  }
};

export const deliveryLogin = async (email: string, password: string) => {
  try {
    const response = await axios.post(`${BASE_URL}/delivery/login`, {
      email,
      password,
    });

    const { accessToken, refreshToken, deliveryPartner } = response.data;

    tokenStorage.set('accessToken', accessToken);
    tokenStorage.set('refreshToken', refreshToken);

    const { setUser } = useAuthStore.getState();

    setUser(deliveryPartner);

    return true;
  } catch (error) {
    console.log('Login Error', error);
    return false;
  }
};

export const refresh_tokens = async () => {
  try {
    const refreshToken = tokenStorage.getString('refreshToken');

    if (!refreshToken) {
      return null;
    }

    const response = await axios.post(`${BASE_URL}/refresh-token`, {
      refreshToken,
    });

    const { accessToken, refreshToken: newRefreshToken } = response.data;

    tokenStorage.set('accessToken', accessToken);
    tokenStorage.set('refreshToken', newRefreshToken);

    return accessToken;
  } catch (error) {
    console.log('REFRESH TOKEN ERROR', error);

    tokenStorage.clearAll();

    return null;
  }
};

export const refetchUser = async (setUser: any) => {
  try {
    const response = await appAxios.get('/user');
    const user = response.data?.user;
    setUser(user);
    return user;
  } catch (error) {
    console.log('Login Error', error);
    return null;
  }
};

export const updateUserLocation = async (data: any, setUser: any) => {
  try {
    const response = await appAxios.patch('/user', data);

    setUser(response.data.user);
  } catch (error) {
    console.log('updateUserLocation Error', error);
  }
};
