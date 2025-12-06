import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Ribbon } from 'lucide-react';
import './index.css';
import { donationData } from './data/donations';
import DonationStats from './components/DonationStats';
import DonationChart from './components/DonationChart';
import DonationTable from './components/DonationTable';

const App = () => {
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDonations(donationData);
      setLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  const totalDonations = donations.reduce((sum, d) => sum + d.amount, 0);
  const uniqueDonors = new Set(donations.map(d => d.donorName)).size;
  const avgDonation = donations.length > 0 ? Math.round(totalDonations / donations.length) : 0;

  if (loading) {
    return (
      <div className="min-h-screen bg-stone-50 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            className="w-16 h-16 border-4 border-purple-400 border-t-transparent rounded-full mx-auto mb-4"
          />
          <p className="text-gray-600 font-medium">Loading donations...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-50">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <Ribbon className="w-8 h-8 text-purple-500" />
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
              Cancer Donation Tracker
            </h1>
            <Ribbon className="w-8 h-8 text-purple-500" />
          </div>
          <p className="text-gray-600 text-lg">
            Tracking hope, one donation at a time
          </p>
        </motion.header>

        <DonationStats
          totalDonations={totalDonations}
          donorCount={uniqueDonors}
          avgDonation={avgDonation}
        />

        <DonationChart donations={donations} />

        <DonationTable donations={donations} />
      </div>
    </div>
  );
};

export default App;
