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

const refreshTOKEN = mongoose.model('RefreshToken', Refreshtoken);

export default refreshTOKEN;