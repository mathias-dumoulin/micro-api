import {Injectable} from '../core';

type User = {id: number, name: string};

@Injectable()
export class UserService {
    private users: User[] = [
        {id: 1, name: "John Doe" }
    ];

    public getUser(): User {
        return this.users[0];
    }

    public updateUser(id: number, partialData: any): User|null {
        const user: User|undefined = this.users.find((user: User) => user.id === id);

        if (user) {
            Object.assign(user, partialData);
            return user;
        }
        return null;
    }
}
