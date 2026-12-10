import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!';
  };
  getHealth(): any{
    return{
    service: 'resistan-api',
    autor: 'Ing. Francisco Higuera',
    version: '0.0.1'}
  }
}
