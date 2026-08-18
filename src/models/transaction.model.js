const mongoose = require("mongoose")

const transactionSchema = new mongoose.Schema({
    fromAccount: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "account",
        required: [true, "transaction must be associated with a account"],
        index: true
    },
    toAccount: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "account",
        required: [true, "transaction must be associated with a account"],
        index: true
    },
    status:{
        type: String,
        enum: {
            values: ["PENDING", "COMPLETED", "FAILED", "REVERSED"],
            message: "status must be one of PENDING, COMPLETED, FAILED, REVERSED"
        },
        default: "PENDING"
    },
    amount: {
        type: Number,
        required: [true, "transaction must have an amount"],
        min: [0, "transaction amount must be greater than 0"]
    },
    idempotencyKey: {
        type: String,
        required: [true, "transaction must have an idempotency key"],
        unique: true,
        index: true
    }
}, {
    timestamps: true
})

const transactionModel = mongoose.model("transaction", transactionSchema)

module.exports = transactionModel