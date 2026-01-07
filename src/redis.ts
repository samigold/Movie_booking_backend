import { createClient } from 'redis';

export const redisClient = createClient({
    url: 'redis://localhost:6379'
});

redisClient.on('connect', () => {
    console.log('Connected to Redis');
});

redisClient.connect().catch((error) => {
    console.error('Redis connection error:', error);
});