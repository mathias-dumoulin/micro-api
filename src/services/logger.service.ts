import {Injectable} from '../core';

@Injectable()
export class LoggerService {
    public log(message: string): void {
        console.log(`Logger: ${message}`);
    }
}
