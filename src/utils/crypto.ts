import crypto from 'crypto';

export function signPayload(payload: string, secret: string): string {
    const h = crypto.createHmac('sha256', secret);
    h.update(payload);
    return h.digest('base64');
}
