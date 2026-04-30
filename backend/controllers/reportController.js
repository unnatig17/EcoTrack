import { reports, users, eco_points_log } from '../config/db.js';
import axios from 'axios';

export const createReport = async (req, res) => {
  const { waste_type, description, latitude, longitude, image_url } = req.body;
  const user_id = req.user.id;

  try {
    const newReport = {
      id: reports.length + 1,
      user_id,
      waste_type,
      description,
      image_url,
      latitude,
      longitude,
      status: 'pending',
      reported_at: new Date()
    };
    
    reports.push(newReport);

    // Update user eco points
    const user = users.find(u => u.id === user_id);
    if (user) {
      user.eco_points = (user.eco_points || 0) + 100;
      eco_points_log.push({
        id: eco_points_log.length + 1,
        user_id,
        points_change: 100,
        reason: 'Trash report submitted',
        created_at: new Date()
      });
    }

    // Call AI Service (Optional/Async Proxy)
    try {
      // In development environment, we might use the proxy defined in server.js
      // or directly call the port. 
      // Since it's backend calling backend, we call localhost:8000
      axios.post('http://localhost:8000/api/classify-waste', {
        image_url: image_url
      }).catch(err => console.log('AI Service background failure:', err.message));
    } catch (aiError) {
      console.error('AI Service Error:', aiError.message);
    }

    res.status(201).json(newReport);
  } catch (error) {
    console.error('Report submission error:', error);
    res.status(500).json({ error: 'Report submission failed', details: error.message });
  }
};

export const getReports = async (req, res) => {
  try {
    // Return all reports, sorted by date (newest first)
    const sortedReports = [...reports].sort((a, b) => new Date(b.reported_at) - new Date(a.reported_at));
    res.json(sortedReports);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getAdminStats = async (req, res) => {
  try {
    const totalReports = reports.length;
    const totalUsers = users.length;
    
    // Group reports by user
    const userStats = users.map(user => {
      const userReports = reports.filter(r => r.user_id === user.id);
      return {
        id: user.id,
        username: user.username,
        email: user.email,
        reportCount: userReports.length,
        ecoPoints: user.eco_points
      };
    }).filter(u => u.reportCount > 0);

    // Mock predictive data (6 months)
    const months = ['May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'];
    const predictions = months.map((month, i) => ({
      month,
      predicted: Math.floor(reports.length * (1 + (i * 0.15)) + Math.random() * 5),
      actual: i === 0 ? reports.length : null
    }));

    // Mock AI efficiency recommendations
    const suggestions = [
      "Increase collection frequency in high-density report zones identified in Zone A.",
      "Deployment of smart waste bins could reduce overflow reports by 24%.",
      "User engagement is high; community-led cleanup drives would be highly effective this month.",
      "Waste type 'Plastic' is surging; suggest targeted recycling education campaign."
    ];

    res.json({
      summary: {
        totalReports,
        totalUsers,
        verifiedReports: reports.filter(r => r.status === 'verified').length,
        pendingReports: reports.filter(r => r.status === 'pending').length
      },
      userStats,
      predictions,
      suggestions
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
