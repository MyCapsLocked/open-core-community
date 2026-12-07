import { readToken } from '@demo/tokens';

const tokens = new Map([['primary', '#336699']]);
console.log(JSON.stringify(readToken(tokens, 'primary')));
