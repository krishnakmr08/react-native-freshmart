import { Platform } from 'react-native';

const USE_LOCAL_SERVER = false;

const LOCAL_URL =
  Platform.OS === 'android' ? 'http://10.0.2.2:3000' : 'http://localhost:3000';

const PRODUCTION_URL = 'https://freshmartapi.onrender.com';

const SERVER_URL = USE_LOCAL_SERVER ? LOCAL_URL : PRODUCTION_URL;

export const BASE_URL = `${SERVER_URL}/api`;

export const SOCKET_URL = SERVER_URL;

export const BRANCH_ID = '6adbbebc7f089284f5da4949';

export const GOOGLE_MAP_API = 'AIzaSyC0khj6aM1ROrehyX_y6OB_JzcX-gYmhMM';
