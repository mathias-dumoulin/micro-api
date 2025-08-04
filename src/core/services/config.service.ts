import fs from 'fs';
import path from 'path';
import {CLI} from '../cli';

interface ConfigOptions {
    envFilePath?: string;
}

export class ConfigService {
    private envConfig: {[key: string]: string} = {};

    constructor(options?: ConfigOptions) {
        const envFile: string = options?.envFilePath || '.env';
        this.envConfig = this.loadEnvFile(envFile);
    }

    private loadEnvFile(filePath: string): any {
        const envPath: string = path.resolve(process.cwd(), filePath);

        if (!fs.existsSync(envPath)) {
            CLI.warn(`Le fichier ${filePath} est introuvable. Utilisation des variables d'environnement existantes.`);

            return process.env as { [key: string]: string };
        }

        const envContent: string = fs.readFileSync(envPath, 'utf-8');
        const envVariables: {[key: string]: string} = {};

        envContent.split('\n').forEach((line: string) => {
            if (line.trim() && !line.startsWith('#')) {
                const [key, value] = line.split('=');
                if (key && value) {
                    envVariables[key.trim()] = value.trim();
                }
            }
        });

        Object.keys(envVariables).forEach(key => {
            process.env[key] = envVariables[key];
        });

        return {...process.env, ...envVariables};
    }

    get<T = any>(key: string, defaultValue?: T): T|undefined {
        const value: string = this.envConfig[key] ?? defaultValue;

        if (value === undefined) {
            return undefined;
        }

        if (!isNaN(Number(value))) {
            return Number(value) as T;
        }

        if (value.toLowerCase() === 'true' || value === '1') {
            return true as T;
        }

        if (value.toLowerCase() === 'false' || value === '0') {
            return false as T;
        }

        return value as T;
    }
}
