import mongoose from 'mongoose';

const MONGODB_URL= process.env.MONGODB_URL;

const connect = async () => {
    const connectionState = mongoose.connection.readyState;

    if(connectionState ===1){
        console.log('MongoDB is already connected');
        return;
    }

    if(connectionState===2){
        console.log('Connecting...')
        return;       
    }

    try {
        mongoose.connect(MONGODB_URL!, {
            dbName: 'next16restapi',
            bufferCommands: true,
        })
        console.log('Connected');        
    }
    catch(err:unknown){
        console.log('Error:', err instanceof Error ? err.message : String(err));
        throw new Error(err instanceof Error ? err.message : String(err))
    }
}

export default connect;