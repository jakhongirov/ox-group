import { Injectable } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class OxService {
  async request(
    subdomain: string,
    token: string,
    endpoint: string,
    params = {},
  ) {
    const url = `https://${subdomain}.ox-sys.com/${endpoint}`;
    return await axios.get(url, {
      headers: {
        Accept: 'application/json',
        Authorization: token.startsWith('Bearer ') ? token : `Bearer ${token}`,
      },
      params,
    });
  }
}
