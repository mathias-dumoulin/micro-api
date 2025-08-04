import {Controller, Get, Post, Patch, Request, Context} from '../core';
import {UserService, LoggerService} from '../services';

@Controller([UserService, LoggerService])
export class UserController {
    constructor(private userService: UserService, private loggerService: LoggerService) {}

    @Get('/users')
    public getAllUsers(request: Request, context: Context) {
        const users = [this.userService.getUser()];
        this.loggerService.log('Fetched all users');
        return context.json(users);
    }

    @Post('/users')
    public createUser(request: Request, context: Context) {
        const newUser: any = request.body;
        this.loggerService.log(`User created: ${JSON.stringify(newUser)}`);
        return context.json(newUser, 201);
    }

    @Patch('/users/:id')
    public updateUser(request: Request, context: Context) {
        const id: number = parseInt(request.params.id, 10);
        const updatedUser: any = this.userService.updateUser(id, request.body);
        if (updatedUser) {
            this.loggerService.log(`User updated: ${JSON.stringify(updatedUser)}`);
            return context.json(updatedUser);
        } else {
            return context.json({message: 'User not found'}, 404);
        }
    }
}
