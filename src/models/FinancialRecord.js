const mongoose = require('mongoose');
const { recordTypes, recordCategories } = require('../config/constants');

const financialRecordSchema = new mongoose.Schema(
  {
    amount: {
      type: Number,
      required: [true, 'Amount is required'],
      min: [0.01, 'Amount must be greater than 0'],
    },

    type: {
      type: String,
      required: [true, 'Type is required'],
      enum: {
        values: recordTypes,
        message: 'Invalid type',
      },
    },

    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: {
        values: recordCategories,
        message: 'Invalid category',
      },
    },

    date: {
      type: Date,
      required: true,
      default: Date.now,
    },

    notes: {
      type: String,
      trim: true,
      maxlength: 500,
      default: '',
    },

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },

    isDeleted: {
      type: Boolean,
      default: false,
    },

    deletedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

financialRecordSchema.index({ user: 1, date: -1 });

financialRecordSchema.methods.softDelete = async function () {
  this.isDeleted = true;
  this.deletedAt = new Date();
  return this.save();
};

module.exports = mongoose.model('FinancialRecord', financialRecordSchema);