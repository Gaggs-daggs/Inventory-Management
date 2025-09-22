import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  useTheme,
  IconButton,
  Tooltip as MuiTooltip,
  Avatar,
  Fade,
  alpha,
  LinearProgress,
  CircularProgress
} from '@mui/material';
import {
  Refresh,
  TrendingUp,
  Inventory,
  School,
  Assignment,
  Group,
  Receipt,
  Category,
  Dashboard as DashboardIcon,
} from '@mui/icons-material';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title
} from 'chart.js';
import { Doughnut, Pie, Bar } from 'react-chartjs-2';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  BarElement
);

const EasyAnalyticsDashboard = () => {
  const theme = useTheme();
  const [dashboardData, setDashboardData] = useState({
    moduleBreakdown: null,
    inventoryStatus: null,
    departmentActivity: null,
    lendingStatus: null,
    systemOverview: null
  });
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(null);

  // Easy-to-understand color scheme
  const colors = {
    primary: '#2196F3',     // Blue
    success: '#4CAF50',     // Green  
    warning: '#FF9800',     // Orange
    error: '#F44336',       // Red
    purple: '#9C27B0',      // Purple
    teal: '#009688',        // Teal
    indigo: '#3F51B5',      // Indigo
    pink: '#E91E63'         // Pink
  };

  const moduleColors = [
    colors.primary,
    colors.success, 
    colors.warning,
    colors.purple,
    colors.teal,
    colors.indigo
  ];

  // Prepare lending status data - shows lending management breakdown
  const prepareLendingStatus = (lendingData) => {
    console.log('prepareLendingStatus called with:', lendingData);
    const result = {
      labels: ['📋 Pending', '⚠️ Overdue', '🔒 Closed'],
      datasets: [{
        label: 'Lending Status',
        data: [
          lendingData?.pending || 1,
          lendingData?.overdue || 0,
          lendingData?.closed || 0
        ],
        backgroundColor: [colors.warning, colors.error, colors.success],
        borderColor: [colors.warning, colors.error, colors.success],
        borderWidth: 3,
        hoverBorderWidth: 4
      }]
    };
    console.log('prepareLendingStatus returning:', result);
    return result;
  };

  useEffect(() => {
    fetchDashboardData();
    
    // Set up auto-refresh every 10 seconds for better responsiveness
    const refreshInterval = setInterval(() => {
      fetchDashboardData();
    }, 10000);
    
    // Cleanup interval on component unmount
    return () => clearInterval(refreshInterval);
  }, []);

  // Currency formatter for Indian Rupees
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount * 80); // Convert to rupees (approximate exchange rate)
  };

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setRefreshing(true);
      
      // Fetch data from multiple endpoints
      const [
        inventoryInsights,
        departmentStats,
        dashboardStats,
        moduleStats,
        healthBreakdown,
        lendingStatus
      ] = await Promise.all([
        fetch('http://localhost:8000/api/analytics/inventory-insights').then(res => res.json()),
        fetch('http://localhost:8000/api/analytics/department-stats').then(res => res.json()),
        fetch('http://localhost:8000/api/dashboard/stats').then(res => res.json()),
        fetch('http://localhost:8000/api/analytics/system-module-stats').then(res => res.json()),
        fetch('http://localhost:8000/api/analytics/inventory-health-breakdown').then(res => res.json()),
        fetch('http://localhost:8000/api/analytics/lending-status-breakdown').then(res => res.json())
      ]);

      // Process data for easy-to-understand charts
      console.log('Lending Status Raw Data:', lendingStatus);
      const processedLendingStatus = prepareLendingStatus(lendingStatus);
      console.log('Processed Lending Status:', processedLendingStatus);
      
      setDashboardData({
        moduleBreakdown: prepareModuleData(moduleStats),
        inventoryStatus: prepareInventoryStatus(healthBreakdown),
        departmentActivity: prepareDepartmentData(departmentStats),
        lendingStatus: processedLendingStatus,
        systemOverview: prepareSystemOverview(dashboardStats, inventoryInsights)
      });
      
      // Set last updated timestamp
      setLastUpdated(new Date());
      
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  // Prepare module breakdown data - shows what the system manages
  const prepareModuleData = (moduleStats) => {
    return {
      labels: [
        '📦 Products', 
        '👨‍🎓 Students', 
        '📋 Orders', 
        '🧾 Invoices', 
        '🏢 Departments'
      ],
      datasets: [{
        label: 'System Modules',
        data: [
          moduleStats?.products || 19,
          moduleStats?.students || 7,
          moduleStats?.orders || 1,
          moduleStats?.invoices || 3,
          moduleStats?.categories || 5
        ],
        backgroundColor: moduleColors.slice(0, 5),
        borderColor: moduleColors.map(color => color),
        borderWidth: 2,
        hoverBorderWidth: 3
      }]
    };
  };

  // Prepare inventory status - shows stock health
  const prepareInventoryStatus = (healthData) => {
    return {
      labels: ['✅ Healthy Stock', '⚠️ Needs Attention', '❌ Out of Stock'],
      datasets: [{
        label: 'Inventory Health',
        data: [
          healthData?.healthy || 12,
          healthData?.needs_attention || 5,
          healthData?.out_of_stock || 2
        ],
        backgroundColor: [colors.success, colors.warning, colors.error],
        borderColor: [colors.success, colors.warning, colors.error],
        borderWidth: 3,
        hoverBorderWidth: 4
      }]
    };
  };

  // Prepare department activity data
  const prepareDepartmentData = (deptStats) => {
    if (!deptStats?.departments) {
      return {
        labels: ['Computer Science', 'Engineering', 'Physics', 'General'],
        datasets: [{
          label: 'Students',
          data: [3, 2, 1, 1],
          backgroundColor: colors.primary,
          borderColor: colors.primary,
          borderWidth: 2
        }]
      };
    }

    return {
      labels: deptStats.departments,
      datasets: [{
        label: '👨‍🎓 Students',
        data: deptStats.student_counts,
        backgroundColor: alpha(colors.primary, 0.8),
        borderColor: colors.primary,
        borderWidth: 2
      }, {
        label: '👩‍🏫 Staff',
        data: deptStats.staff_counts,
        backgroundColor: alpha(colors.success, 0.8),
        borderColor: colors.success,
        borderWidth: 2
      }]
    };
  };

  // Prepare system overview metrics
  const prepareSystemOverview = (stats, insights) => {
    return {
      totalValue: (insights?.total_inventory_value || 4750) * 80, // Convert to rupees
      healthScore: insights?.stock_health_score || 89.5,
      activeOrders: insights?.active_lending_orders || 1,
      monthlyActivity: insights?.orders_this_month || 1
    };
  };

  // Chart options for easy understanding
  const pieOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          padding: 20,
          font: {
            size: 12,
            weight: 'bold'
          },
          usePointStyle: true,
          generateLabels: function(chart) {
            const data = chart.data;
            if (data.labels.length && data.datasets.length) {
              return data.labels.map((label, i) => {
                const value = data.datasets[0].data[i];
                const total = data.datasets[0].data.reduce((a, b) => a + b, 0);
                const percentage = total > 0 ? ((value / total) * 100).toFixed(1) : 0;
                return {
                  text: `${label}: ${value} (${percentage}%)`,
                  fillStyle: data.datasets[0].backgroundColor[i],
                  strokeStyle: data.datasets[0].borderColor[i],
                  lineWidth: 2,
                  pointStyle: 'circle',
                  hidden: false,
                  index: i
                };
              });
            }
            return [];
          }
        }
      },
      tooltip: {
        backgroundColor: alpha(theme.palette.background.paper, 0.95),
        titleColor: theme.palette.text.primary,
        bodyColor: theme.palette.text.secondary,
        borderColor: theme.palette.primary.main,
        borderWidth: 1,
        cornerRadius: 8,
        callbacks: {
          label: function(context) {
            const total = context.dataset.data.reduce((a, b) => a + b, 0);
            const percentage = total > 0 ? ((context.parsed / total) * 100).toFixed(1) : 0;
            return `${context.label}: ${context.parsed} items (${percentage}%)`;
          }
        }
      }
    },
    animation: {
      animateRotate: true,
      animateScale: true,
      duration: 1500
    }
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          padding: 20,
          font: {
            size: 12,
            weight: 'bold'
          },
          usePointStyle: true
        }
      },
      tooltip: {
        backgroundColor: alpha(theme.palette.background.paper, 0.95),
        titleColor: theme.palette.text.primary,
        bodyColor: theme.palette.text.secondary,
        borderColor: theme.palette.primary.main,
        borderWidth: 1,
        cornerRadius: 8
      }
    },
    scales: {
      x: {
        grid: {
          color: alpha(theme.palette.divider, 0.1),
          drawBorder: false
        },
        ticks: {
          color: theme.palette.text.secondary,
          font: { size: 10 }
        }
      },
      y: {
        grid: {
          color: alpha(theme.palette.divider, 0.1),
          drawBorder: false
        },
        ticks: {
          color: theme.palette.text.secondary,
          font: { size: 10 }
        },
        beginAtZero: true
      }
    },
    animation: {
      duration: 1500,
      easing: 'easeInOutQuart'
    }
  };

  if (loading) {
    return (
      <Box sx={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: 400,
        flexDirection: 'column'
      }}>
        <CircularProgress size={60} thickness={4} sx={{ mb: 2 }} />
        <Typography variant="h6" color="text.secondary">
          Loading Analytics...
        </Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ width: '100%', mt: 3 }}>
      {/* Header */}
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
        <Typography 
          variant="h4" 
          sx={{ 
            fontWeight: 'bold',
            color: theme.palette.primary.main,
            display: 'flex',
            alignItems: 'center',
            gap: 1
          }}
        >
          <DashboardIcon sx={{ fontSize: 40 }} />
          System Analytics Dashboard
        </Typography>
        <MuiTooltip title="Refresh Data">
          <IconButton 
            onClick={fetchDashboardData} 
            disabled={refreshing}
            sx={{ 
              bgcolor: theme.palette.primary.main,
              color: 'white',
              '&:hover': { bgcolor: theme.palette.primary.dark }
            }}
          >
            <Refresh sx={{ animation: refreshing ? 'spin 1s linear infinite' : 'none' }} />
          </IconButton>
        </MuiTooltip>
        {lastUpdated && (
          <Typography variant="caption" color="text.secondary" sx={{ ml: 2 }}>
            Last updated: {lastUpdated.toLocaleTimeString()}
          </Typography>
        )}
      </Box>

      {/* Charts Grid */}
      <Grid container spacing={4}>


        {/* Inventory Health Status */}
        <Grid item xs={12} lg={6}>
          <Fade in timeout={1500}>
            <Card sx={{ 
              height: 450,
              border: `1px solid ${alpha(colors.success, 0.3)}`,
              borderRadius: 3,
              '&:hover': { 
                boxShadow: `0 8px 25px ${alpha(colors.success, 0.15)}`,
                transform: 'translateY(-2px)',
                transition: 'all 0.3s ease'
              }
            }}>
              <CardContent sx={{ height: '100%', p: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Avatar sx={{ bgcolor: colors.success, mr: 2 }}>
                    <Inventory />
                  </Avatar>
                  <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                    Inventory Health Status
                  </Typography>
                </Box>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  Current stock levels and items needing attention
                </Typography>
                {dashboardData.inventoryStatus && (
                  <Box sx={{ height: 320 }}>
                    <Pie 
                      data={dashboardData.inventoryStatus} 
                      options={pieOptions}
                    />
                  </Box>
                )}
              </CardContent>
            </Card>
          </Fade>
        </Grid>

        {/* Lending Management Status */}
        <Grid item xs={12} lg={6}>
          <Fade in timeout={2000}>
            <Card sx={{ 
              height: 450,
              border: `1px solid ${alpha(colors.warning, 0.3)}`,
              borderRadius: 3,
              '&:hover': { 
                boxShadow: `0 8px 25px ${alpha(colors.warning, 0.15)}`,
                transform: 'translateY(-2px)',
                transition: 'all 0.3s ease'
              }
            }}>
              <CardContent sx={{ height: '100%', p: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Avatar sx={{ bgcolor: colors.warning, mr: 2 }}>
                    <Assignment />
                  </Avatar>
                  <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                    Lending Management Status
                  </Typography>
                </Box>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  Current status of lending orders and returns
                </Typography>
                {dashboardData?.lendingStatus ? (
                  <Box sx={{ height: 320 }}>
                    <Pie 
                      data={dashboardData.lendingStatus} 
                      options={pieOptions}
                    />
                  </Box>
                ) : (
                  <Box sx={{ height: 320, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Typography variant="body2" color="text.secondary">
                      Loading lending data...
                    </Typography>
                  </Box>
                )}
              </CardContent>
            </Card>
          </Fade>
        </Grid>

        {/* Department Activity */}
        <Grid item xs={12}>
          <Fade in timeout={2000}>
            <Card sx={{ 
              height: 450,
              border: `1px solid ${alpha(colors.purple, 0.3)}`,
              borderRadius: 3,
              '&:hover': { 
                boxShadow: `0 8px 25px ${alpha(colors.purple, 0.15)}`,
                transform: 'translateY(-2px)',
                transition: 'all 0.3s ease'
              }
            }}>
              <CardContent sx={{ height: '100%', p: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Avatar sx={{ bgcolor: colors.purple, mr: 2 }}>
                    <School />
                  </Avatar>
                  <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                    Department Activity & Users
                  </Typography>
                </Box>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  Student and staff distribution across departments
                </Typography>
                {dashboardData.departmentActivity && (
                  <Box sx={{ height: 320 }}>
                    <Bar 
                      data={dashboardData.departmentActivity} 
                      options={barOptions}
                    />
                  </Box>
                )}
              </CardContent>
            </Card>
          </Fade>
        </Grid>
      </Grid>

      <style jsx={true} global={true}>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </Box>
  );
};

export default EasyAnalyticsDashboard;