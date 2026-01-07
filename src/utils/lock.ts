import { redisClient } from '../redis';
import { v4 as uuid } from 'uuid';

export async function withLock(
    key: string,
    fn: () => Promise<any>,
) {
    const lockId = uuid();
    const  acquired = await redisClient.set(key, lockId, {
        NX: true,
        PX: 5000
    })

    if (!acquired) throw new Error('Seat is Locked');

    try {
        return await fn();
    } finally {
        const current = await redisClient.get(key);
        if (current === lockId) {
            await redisClient.del(key);
        }
    }
}