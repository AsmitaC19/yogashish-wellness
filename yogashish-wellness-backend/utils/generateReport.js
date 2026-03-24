import mongoose from 'mongoose';
import dotenv from 'dotenv';
import generateMonthlyPaymentsReport from "../controllers/report.controller.js" ;

dotenv.config();

const systemAdminId = '69771e1f5095d195447328f0';

const run = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || '');
    console.log('Connected to MongoDB');

    const report = await generateMonthlyPaymentsReport(systemAdminId);
    console.log('Report generated:', report);

    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  } catch (err) {
    console.error('Error generating report:', err);
  }
};

run();