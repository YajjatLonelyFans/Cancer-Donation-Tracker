import { motion } from 'framer-motion';
import { DollarSign, Users, TrendingUp } from 'lucide-react';

const DonationStats = ({ totalDonations, donorCount, avgDonation }) => {
  const stats = [
    {
      label: 'Total Donations',
      value: `$${totalDonations.toLocaleString()}`,
      icon: DollarSign,
      color: 'bg-purple-500',
      delay: 0.1
    },
    {
      label: 'Number of Donors',
      value: donorCount,
      icon: Users,
      color: 'bg-purple-400',
      delay: 0.2
    },
    {
      label: 'Average Donation',
      value: `$${avgDonation.toLocaleString()}`,
      icon: TrendingUp,
      color: 'bg-purple-600',
      delay: 0.3
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      {stats.map((stat, idx) => {
        const Icon = stat.icon;
        return (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: stat.delay }}
            className="bg-white rounded-xl shadow-md p-6 border border-purple-100"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium mb-1">
                  {stat.label}
                </p>
                <p className="text-3xl font-bold text-gray-800">
                  {stat.value}
                </p>
              </div>
              <div className={`${stat.color} p-3 rounded-lg`}>
                <Icon className="w-6 h-6 text-white" />
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};

export default DonationStats;

