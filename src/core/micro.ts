import {serve} from '@hono/node-server';
import {Hono} from 'hono';
import {container, ConfigService, RouteDefinition} from './index';
import path from 'path';
import fs from 'fs';

export const routeRegistry = new Map<any, RouteDefinition[]>();

export class Micro {
    private app: Hono = new Hono();
    private router: Hono = new Hono();
    private controllers: any[] = [];
    private configService: ConfigService = container.resolve<ConfigService>(ConfigService);
    private baseURL: string = this.configService.get<string>('BASE_URL') || '/api';
    private port: number = this.configService.get<number>('PORT') || 3000;

    constructor() {
        this.loadControllers();
        this.registerRoutes();
    }

    private loadControllers(): void {
        const directory: string = path.resolve(__dirname, '../controllers');
        const files: string[] = fs.readdirSync(directory);

        for (const file of files) {
            if (file.endsWith('.controller.ts') || file.endsWith('.controller.js')) {
                const controllerPath: string = path.join(directory, file);
                const controllerModule: any = require(controllerPath);

                Object.keys(controllerModule).forEach((exported: string) => {
                    const controller: any = controllerModule[exported];

                    if (typeof controller === 'function') {
                        this.controllers.push(controller);
                    }
                });
            }
        }
    }

    private async computeBody(context: any): Promise<any> {
        let body: any = {};
        try {
            const contentLength: string|undefined = context.req.header('content-length');
            if (contentLength && parseInt(contentLength, 10) > 0) {
                body = await context.req.json();
            }
        } catch (error) {
            console.error('Erreur lors du parsing du body JSON :', error);
        }

        return body;
    }

    private computeQueries(context: any): Record<string, string|string[]> {
        const rawQuery = context.req.query();
        const rawQueries = context.req.queries();

        const query: Record<string, string | string[]> = {};

        for (const key in rawQuery) {
            const multi = rawQueries[key];
            query[key] = multi.length > 1 ? multi : multi[0];
        }

        return query;
    }

    private registerRoutes(): void {
        this.controllers.forEach((controllerClass: any) => {
            // @ts-ignore
            const {dependencies, constructor} = container.resolve(controllerClass);

            const resolvedDependencies: any = dependencies.map((dependency: any) => container.resolve(dependency));
            const controllerInstance: unknown = container.instantiate(constructor, resolvedDependencies);

            container.register(controllerClass, controllerInstance);

            const routes: RouteDefinition[] = routeRegistry.get(controllerClass) || [];
            routes.forEach((route: RouteDefinition) => {
                this.router.on(route.method, route.path, async (context) => {
                    const request = {
                        body: await this.computeBody(context),
                        params: context.req.param(),
                        query: this.computeQueries(context),
                        headers: context.req.header()
                    };
                    // @ts-ignore
                    return controllerInstance[route.handlerName](request, context);
                });
            });
        });
    }

    public bootstrap(): void {
        this.app.route(this.baseURL, this.router);

        serve({
            fetch: this.app.fetch,
            port: this.port
        });
        console.log(`Server is running on http://localhost:${this.port}`);
    }
}
