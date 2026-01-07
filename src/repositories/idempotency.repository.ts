import { IdempotencyKey } from '../models/IdempotencyKey';

export class IdempotencyRepository {
    async find(key: string) {
        return IdempotencyKey.findByPk(key);
    }

    async save(key: string, response: any) {
        await IdempotencyKey.create({ key, response });
    }
}