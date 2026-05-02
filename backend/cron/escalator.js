const cron = require('node-cron');
const Complaint = require('../models/Complaint');
const { getIo } = require('../sockets/socket');

const start = () => {
  // Run every day at midnight
  cron.schedule('0 0 * * *', async () => {
    console.log('Running Escalation Cron Job...');
    try {
      const sevenDaysAgo = new Date();
      sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

      // Find complaints not resolved/escalated older than 7 days
      // level 1 is highest, 3 is lowest. So if level > 1, we can escalate level by subtracting 1.
      const complaintsToEscalate = await Complaint.find({
        status: { $nin: ['Resolved'] },
        createdAt: { $lt: sevenDaysAgo },
        adminLevel: { $gt: 1 }
      });

      for (let complaint of complaintsToEscalate) {
        // Escalate one level up
        complaint.adminLevel -= 1;
        complaint.status = 'Escalated';
        complaint.timeline.push({
          status: 'Escalated',
          notes: `Escalated to level ${complaint.adminLevel} due to 7 days SLA breach.`
        });
        await complaint.save();

        getIo().emit('escalated', { 
          complaintId: complaint._id, 
          newLevel: complaint.adminLevel,
          systemType: complaint.systemType,
          orgCode: complaint.orgCode
        });
      }

      console.log(`Escalated ${complaintsToEscalate.length} complaints.`);
    } catch (err) {
      console.error('Escalation Job Error:', err);
    }
  });
};

module.exports = { start };
