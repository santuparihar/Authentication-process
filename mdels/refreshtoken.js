import mongoose from 'mongoose';

const Refreshtoken = new mongoose.Schema({
    UserId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'user'
    },

    tokenhash: {
        type: String,
        required: true
    },

    expiresAt: {
        type: Date,
        required: true
    }
}, {
    timestamps: true
});

const refreshtoken = mongoose.model('refreshtoken', Refreshtoken);

export default refreshtoken;