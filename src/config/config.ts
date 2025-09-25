import dotenv from 'dotenv';
dotenv.config();

export default {
    port: process.env.PORT || 4000,  
    machineId: process.env.MACHINE_ID || 'MACHINE-STG-001',
    secret: process.env.SECRET || 'stagging-secret-key',
    keyId: process.env.KEY_ID || 'stg-key-1'
}