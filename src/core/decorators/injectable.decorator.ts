import {CLI} from '../cli';
import {container} from '../dependency-container';

export const Injectable = () => {
    return (constructor: any) => {
        CLI.success(`Enregistrement du service : ${constructor.name}`);

        const instance = new constructor();
        container.register(constructor, instance);
    };
}
