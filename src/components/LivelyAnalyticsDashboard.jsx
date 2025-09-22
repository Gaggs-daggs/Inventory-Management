import React, { useState, useEffect } from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  CircularProgress,
  Fade,
  Zoom,
  useTheme,
  alpha,
  IconButton,
  Tooltip as MuiTooltip
} from '@mui/material';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  BarElement,
  Filler
} from 'chart.js';
import { Line, Pie, Bar, Doughnut } from 'react-chartjs-2';
import {
  TrendingUp,
  Inventory,
  School,
  People,
  Assessment,
  Timeline,
  Refresh,
  ShowChart,
  PlayArrow,
  Pause
} from '@mui/icons-material';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  BarElement,
  Filler
);

const LivelyAnalyticsDashboard = () => {
  const theme = useTheme();
  const [chartData, setChartData] = useState({
    lendingTrends: null,
    stockLevels: null,
    departmentStats: null,
    weeklyActivity: null,
    inventoryInsights: null
  });
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [autoRefresh, setAutoRefresh] = useState(false);
  const [selectedChart, setSelectedChart] = useState(null);
  const [animationKey, setAnimationKey] = useState(0);

  // Enhanced vibrant color palettes
  const colorPalettes = {
    neon: ['#ff006e', '#fb5607', '#ffbe0b', '#8338ec', '#3a86ff'],
    ocean: ['#0077be', '#00a8cc', '#40e0d0', '#7fffd4', '#b0e0e6'],
    sunset: ['#ff6b6b', '#feca57', '#ff9ff3', '#54a0ff', '#5f27cd'],
    forest: ['#00b894', '#00cec9', '#55a3ff', '#a29bfe', '#fd79a8'],
    fire: ['#e74c3c', '#e67e22', '#f39c12', '#f1c40f', '#2ecc71']
  };

  useEffect(() => {
    fetchChartData();
    
    // Auto-refresh every 30 seconds if enabled
    let interval;
    if (autoRefresh) {
      interval = setInterval(() => {
        fetchChartData();
        setAnimationKey(prev => prev + 1);
      }, 30000);
    }
    
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [autoRefresh]);

  const handleChartClick = (chartName) => {
    setSelectedChart(selectedChart === chartName ? null : chartName);
    setAnimationKey(prev => prev + 1);
  };

  const fetchChartData = async () => {
    try {
      setLoading(true);
      setRefreshing(true);
      
      const endpoints = [
        '/api/analytics/lending-trends',
        '/api/analytics/stock-levels', 
        '/api/analytics/department-stats',
        '/api/analytics/weekly-activity',
        '/api/analytics/inventory-insights'
      ];

      const responses = await Promise.all(
        endpoints.map(endpoint => 
          fetch(`http://localhost:8000${endpoint}`)
            .then(res => res.json())
            .catch(err => {
              console.error(`Error fetching ${endpoint}:`, err);
              return null;
            })
        )
      );

      setChartData({
        lendingTrends: responses[0],
        stockLevels: responses[1],
        departmentStats: responses[2],
        weeklyActivity: responses[3],
        inventoryInsights: responses[4]
      });
    } catch (err) {
      console.error('Error fetching chart data:', err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  // Create animated gradient background
  const createGradient = (ctx, colors) => {
    const gradient = ctx.createLinearGradient(0, 0, 0, 300);
    colors.forEach((color, index) => {
      gradient.addColorStop(index / (colors.length - 1), color);
    });
    return gradient;
  };

  // Enhanced chart options with animations and interactivity
  const getEnhancedLineOptions = (title, icon) => ({
    responsive: true,
    maintainAspectRatio: false,
    animation: {
      duration: 2500,
      easing: 'easeInOutCubic',
      delay: (context) => context.dataIndex * 200,
    },
    interaction: {
      mode: 'index',
      intersect: false,
    },
    plugins: {
      legend: {
        position: 'top',
        labels: {
          usePointStyle: true,
          padding: 20,
          font: {
            size: 13,
            weight: 'bold'
          },
          color: theme.palette.text.primary
        }
      },
      title: {
        display: true,
        text: `${icon} ${title}`,
        font: {
          size: 18,
          weight: 'bold'
        },
        color: theme.palette.primary.main,
        padding: 25
      },
      tooltip: {
        backgroundColor: alpha(theme.palette.background.paper, 0.95),
        titleColor: theme.palette.text.primary,
        bodyColor: theme.palette.text.secondary,
        borderColor: theme.palette.primary.main,
        borderWidth: 2,
        cornerRadius: 15,
        displayColors: true,
        titleFont: { size: 14, weight: 'bold' },
        bodyFont: { size: 12 },
        callbacks: {
          title: function(context) {
            return `📊 ${context[0].label}`;
          },
          label: function(context) {
            return `${context.dataset.label}: ${context.parsed.y} items 🔥`;
          }
        }
      }
    },
    scales: {
      x: {
        grid: {
          color: alpha(theme.palette.divider, 0.1),
          drawBorder: false,
        },
        ticks: {
          color: theme.palette.text.secondary,
          font: { size: 12, weight: '500' }
        }
      },
      y: {
        grid: {
          color: alpha(theme.palette.divider, 0.1),
          drawBorder: false,
        },
        ticks: {
          color: theme.palette.text.secondary,
          font: { size: 12, weight: '500' }
        }
      }
    },
    elements: {
      point: {
        radius: 8,
        hoverRadius: 12,
        borderWidth: 3,
        hoverBorderWidth: 4,
        backgroundColor: theme.palette.background.paper,
        shadowColor: 'rgba(0,0,0,0.3)',
        shadowBlur: 10
      },
      line: {
        tension: 0.4,
        borderWidth: 4,
        fill: true,
        shadowColor: 'rgba(0,0,0,0.2)',
        shadowBlur: 15
      }
    }
  });

  const getEnhancedPieOptions = (title, icon) => ({
    responsive: true,
    maintainAspectRatio: false,
    animation: {
      animateRotate: true,
      animateScale: true,
      duration: 3000,
      easing: 'easeInOutElastic'
    },
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          usePointStyle: true,
          padding: 18,
          font: {
            size: 12,
            weight: 'bold'
          },
          color: theme.palette.text.primary,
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
                  hidden: isNaN(value),
                  index: i
                };
              });
            }
            return [];
          }
        }
      },
      title: {
        display: true,
        text: `${icon} ${title}`,
        font: {
          size: 18,
          weight: 'bold'
        },
        color: theme.palette.primary.main,
        padding: 25
      },
      tooltip: {
        backgroundColor: alpha(theme.palette.background.paper, 0.95),
        titleColor: theme.palette.text.primary,
        bodyColor: theme.palette.text.secondary,
        borderColor: theme.palette.primary.main,
        borderWidth: 2,
        cornerRadius: 15,
        titleFont: { size: 14, weight: 'bold' },
        bodyFont: { size: 12 },
        callbacks: {
          title: function(context) {
            return `📈 ${context[0].label}`;
          },
          label: function(context) {
            const total = context.dataset.data.reduce((a, b) => a + b, 0);
            const percentage = total > 0 ? ((context.parsed / total) * 100).toFixed(1) : 0;
            return `${context.label}: ${context.parsed} items (${percentage}%) 🎯`;
          }
        }
      }
    },
    elements: {
      arc: {
        borderWidth: 4,
        borderColor: theme.palette.background.paper,
        hoverBorderWidth: 6,
        shadowColor: 'rgba(0,0,0,0.3)',
        shadowBlur: 15
      }
    }
  });

  const getEnhancedBarOptions = (title, icon) => ({
    responsive: true,
    maintainAspectRatio: false,
    animation: {
      duration: 2000,
      easing: 'easeInOutBounce',
      delay: (context) => context.dataIndex * 300,
    },
    interaction: {
      mode: 'index',
      intersect: false,
    },
    plugins: {
      legend: {
        position: 'top',
        labels: {
          usePointStyle: true,
          padding: 20,
          font: {
            size: 13,
            weight: 'bold'
          },
          color: theme.palette.text.primary
        }
      },
      title: {
        display: true,
        text: `${icon} ${title}`,
        font: {
          size: 18,
          weight: 'bold'
        },
        color: theme.palette.primary.main,
        padding: 25
      },
      tooltip: {
        backgroundColor: alpha(theme.palette.background.paper, 0.95),
        titleColor: theme.palette.text.primary,
        bodyColor: theme.palette.text.secondary,
        borderColor: theme.palette.primary.main,
        borderWidth: 2,
        cornerRadius: 15,
        titleFont: { size: 14, weight: 'bold' },
        bodyFont: { size: 12 },
        callbacks: {
          title: function(context) {
            return `🏢 ${context[0].label}`;
          },
          label: function(context) {
            return `${context.dataset.label}: ${context.parsed.y} 🚀`;
          }
        }
      }
    },
    scales: {
      x: {
        grid: {
          color: alpha(theme.palette.divider, 0.1),
          drawBorder: false,
        },
        ticks: {
          color: theme.palette.text.secondary,
          font: { size: 12, weight: '500' }
        }
      },
      y: {
        grid: {
          color: alpha(theme.palette.divider, 0.1),
          drawBorder: false,
        },
        ticks: {
          color: theme.palette.text.secondary,
          font: { size: 12, weight: '500' }
        }
      }
    },
    elements: {
      bar: {
        borderRadius: 8,
        borderSkipped: false,
        shadowColor: 'rgba(0,0,0,0.2)',
        shadowBlur: 10
      }
    }
  });

  // Enhanced chart data preparations
  const prepareLendingTrendData = (data) => {
    if (!data || !data.weeks) return null;
    
    return {
      labels: data.weeks,
      datasets: [
        {
          label: '📤 Items Lent',
          data: data.lending_counts || [],
          borderColor: colorPalettes.ocean[0],
          backgroundColor: alpha(colorPalettes.ocean[0], 0.1),
          borderWidth: 4,
          fill: true,
          tension: 0.4,
          pointBackgroundColor: colorPalettes.ocean[0],
          pointBorderColor: '#fff',
          pointBorderWidth: 3,
          pointRadius: 8,
          pointHoverRadius: 12,
          shadowColor: 'rgba(0,119,190,0.3)',
          shadowBlur: 15
        },
        {
          label: '📥 Items Returned',
          data: data.return_counts || [],
          borderColor: colorPalettes.sunset[1],
          backgroundColor: alpha(colorPalettes.sunset[1], 0.1),
          borderWidth: 4,
          fill: true,
          tension: 0.4,
          pointBackgroundColor: colorPalettes.sunset[1],
          pointBorderColor: '#fff',
          pointBorderWidth: 3,
          pointRadius: 8,
          pointHoverRadius: 12,
          shadowColor: 'rgba(230,126,34,0.3)',
          shadowBlur: 15
        }
      ]
    };
  };

  const prepareStockLevelData = (data) => {
    if (!data) return null;
    
    return {
      labels: ['🟢 In Stock', '🟡 Medium Stock', '🟠 Low Stock', '🔴 Out of Stock'],
      datasets: [
        {
          label: 'Inventory Status',
          data: [
            data.in_stock || 0,
            data.medium_stock || 0,
            data.low_stock || 0,
            data.out_of_stock || 0
          ],
          backgroundColor: [
            colorPalettes.forest[0],
            colorPalettes.sunset[1],
            colorPalettes.fire[1],
            colorPalettes.fire[0]
          ],
          borderColor: [
            colorPalettes.forest[0],
            colorPalettes.sunset[1],
            colorPalettes.fire[1],
            colorPalettes.fire[0]
          ],
          borderWidth: 3,
          hoverBorderWidth: 5,
          shadowColor: 'rgba(0,0,0,0.3)',
          shadowBlur: 15
        }
      ]
    };
  };

  const prepareDepartmentData = (data) => {
    if (!data || !data.departments) return null;
    
    return {
      labels: data.departments,
      datasets: [
        {
          label: '👨‍🎓 Students',
          data: data.student_counts || [],
          backgroundColor: colorPalettes.ocean.map(color => alpha(color, 0.8)),
          borderColor: colorPalettes.ocean,
          borderWidth: 3,
          borderRadius: 8,
          shadowColor: 'rgba(0,0,0,0.2)',
          shadowBlur: 10
        },
        {
          label: '👩‍🏫 Staff',
          data: data.staff_counts || [],
          backgroundColor: colorPalettes.sunset.map(color => alpha(color, 0.8)),
          borderColor: colorPalettes.sunset,
          borderWidth: 3,
          borderRadius: 8,
          shadowColor: 'rgba(0,0,0,0.2)',
          shadowBlur: 10
        }
      ]
    };
  };

  const prepareActivityData = (data) => {
    if (!data || !data.days) return null;
    
    return {
      labels: data.days,
      datasets: [
        {
          label: '📋 Orders',
          data: data.orders || [],
          borderColor: colorPalettes.neon[0],
          backgroundColor: alpha(colorPalettes.neon[0], 0.1),
          borderWidth: 4,
          fill: true,
          tension: 0.4,
          pointBackgroundColor: colorPalettes.neon[0],
          pointBorderColor: '#fff',
          pointBorderWidth: 3,
          pointRadius: 8,
          pointHoverRadius: 12
        },
        {
          label: '🔄 Returns',
          data: data.returns || [],
          borderColor: colorPalettes.forest[1],
          backgroundColor: alpha(colorPalettes.forest[1], 0.1),
          borderWidth: 4,
          fill: true,
          tension: 0.4,
          pointBackgroundColor: colorPalettes.forest[1],
          pointBorderColor: '#fff',
          pointBorderWidth: 3,
          pointRadius: 8,
          pointHoverRadius: 12
        }
      ]
    };
  };

  if (loading) {
    return (
      <Box sx={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: 400,
        background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.1)}, ${alpha(theme.palette.secondary.main, 0.1)})`
      }}>
        <Box sx={{ textAlign: 'center' }}>
          <CircularProgress size={60} thickness={4} sx={{ color: theme.palette.primary.main, mb: 2 }} />
          <Typography variant="h6" sx={{ color: theme.palette.text.secondary }}>
            Loading Amazing Analytics... 🚀
          </Typography>
        </Box>
      </Box>
    );
  }

  return (
    <Box sx={{ 
      width: '100%', 
      mt: 3,
      background: `linear-gradient(135deg, ${alpha(theme.palette.background.default, 0.8)}, ${alpha(theme.palette.background.paper, 0.9)})`,
      borderRadius: 2,
      p: 2
    }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
        <Typography 
          variant="h4" 
          sx={{ 
            fontWeight: 'bold',
            background: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            display: 'flex',
            alignItems: 'center',
            gap: 1
          }}
        >
          <ShowChart sx={{ fontSize: 40, color: theme.palette.primary.main }} />
          Live Analytics Dashboard
        </Typography>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <MuiTooltip title={autoRefresh ? "Disable Auto-Refresh" : "Enable Auto-Refresh"}>
            <IconButton 
              onClick={() => setAutoRefresh(!autoRefresh)}
              sx={{ 
                background: autoRefresh 
                  ? `linear-gradient(45deg, ${theme.palette.success.main}, ${theme.palette.success.dark})`
                  : `linear-gradient(45deg, ${theme.palette.grey[400]}, ${theme.palette.grey[600]})`,
                color: 'white',
                '&:hover': {
                  transform: 'scale(1.1)',
                  transition: 'transform 0.2s'
                }
              }}
            >
              {autoRefresh ? <Pause /> : <PlayArrow />}
            </IconButton>
          </MuiTooltip>
          <MuiTooltip title="Refresh Data">
            <IconButton 
              onClick={fetchChartData} 
              disabled={refreshing}
              sx={{ 
                background: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                color: 'white',
                '&:hover': {
                  transform: 'scale(1.1)',
                  transition: 'transform 0.2s'
                }
              }}
            >
              <Refresh sx={{ animation: refreshing ? 'spin 1s linear infinite' : 'none' }} />
            </IconButton>
          </MuiTooltip>
        </Box>
      </Box>

      {/* KPI Cards Section */}
      {chartData.inventoryInsights && (
        <Fade in timeout={500}>
          <Grid container spacing={3} sx={{ mb: 4 }}>
            <Grid item xs={12} sm={6} md={3}>
              <Card sx={{ 
                background: `linear-gradient(135deg, ${colorPalettes.ocean[0]}, ${colorPalettes.ocean[1]})`,
                color: 'white',
                height: 120,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: 3,
                boxShadow: `0 8px 32px ${alpha(colorPalettes.ocean[0], 0.3)}`,
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-8px) scale(1.02)',
                  boxShadow: `0 12px 48px ${alpha(colorPalettes.ocean[0], 0.4)}`
                }
              }}>
                <CardContent sx={{ textAlign: 'center', p: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 1 }}>
                    <Inventory sx={{ fontSize: 28, mr: 1 }} />
                    <Typography variant="h3" sx={{ fontWeight: 'bold' }}>
                      {chartData.inventoryInsights.total_items}
                    </Typography>
                  </Box>
                  <Typography variant="body2" sx={{ opacity: 0.9 }}>
                    Total Inventory Items
                  </Typography>
                  <Typography variant="caption" sx={{ opacity: 0.7 }}>
                    Worth ${chartData.inventoryInsights.total_inventory_value?.toLocaleString()}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} sm={6} md={3}>
              <Card sx={{ 
                background: `linear-gradient(135deg, ${colorPalettes.sunset[0]}, ${colorPalettes.sunset[1]})`,
                color: 'white',
                height: 120,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: 3,
                boxShadow: `0 8px 32px ${alpha(colorPalettes.sunset[0], 0.3)}`,
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-8px) scale(1.02)',
                  boxShadow: `0 12px 48px ${alpha(colorPalettes.sunset[0], 0.4)}`
                }
              }}>
                <CardContent sx={{ textAlign: 'center', p: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 1 }}>
                    <Assessment sx={{ fontSize: 28, mr: 1 }} />
                    <Typography variant="h3" sx={{ fontWeight: 'bold' }}>
                      {chartData.inventoryInsights.stock_health_score}%
                    </Typography>
                  </Box>
                  <Typography variant="body2" sx={{ opacity: 0.9 }}>
                    Stock Health Score
                  </Typography>
                  <Typography variant="caption" sx={{ opacity: 0.7 }}>
                    {chartData.inventoryInsights.out_of_stock_items} items out of stock
                  </Typography>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} sm={6} md={3}>
              <Card sx={{ 
                background: `linear-gradient(135deg, ${colorPalettes.forest[0]}, ${colorPalettes.forest[1]})`,
                color: 'white',
                height: 120,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: 3,
                boxShadow: `0 8px 32px ${alpha(colorPalettes.forest[0], 0.3)}`,
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-8px) scale(1.02)',
                  boxShadow: `0 12px 48px ${alpha(colorPalettes.forest[0], 0.4)}`
                }
              }}>
                <CardContent sx={{ textAlign: 'center', p: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 1 }}>
                    <TrendingUp sx={{ fontSize: 28, mr: 1 }} />
                    <Typography variant="h3" sx={{ fontWeight: 'bold' }}>
                      {chartData.inventoryInsights.active_lending_orders}
                    </Typography>
                  </Box>
                  <Typography variant="body2" sx={{ opacity: 0.9 }}>
                    Active Orders
                  </Typography>
                  <Typography variant="caption" sx={{ opacity: 0.7 }}>
                    ${chartData.inventoryInsights.lending_value_in_circulation} in circulation
                  </Typography>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} sm={6} md={3}>
              <Card sx={{ 
                background: `linear-gradient(135deg, ${colorPalettes.neon[0]}, ${colorPalettes.neon[1]})`,
                color: 'white',
                height: 120,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: 3,
                boxShadow: `0 8px 32px ${alpha(colorPalettes.neon[0], 0.3)}`,
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-8px) scale(1.02)',
                  boxShadow: `0 12px 48px ${alpha(colorPalettes.neon[0], 0.4)}`
                }
              }}>
                <CardContent sx={{ textAlign: 'center', p: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 1 }}>
                    <Timeline sx={{ fontSize: 28, mr: 1 }} />
                    <Typography variant="h3" sx={{ fontWeight: 'bold' }}>
                      {chartData.inventoryInsights.orders_this_week}
                    </Typography>
                  </Box>
                  <Typography variant="body2" sx={{ opacity: 0.9 }}>
                    Orders This Week
                  </Typography>
                  <Typography variant="caption" sx={{ opacity: 0.7 }}>
                    {chartData.inventoryInsights.orders_this_month} this month
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Fade>
      )}

      <Grid container spacing={4}>
        {/* Lending Trends */}
        <Grid item xs={12} lg={6}>
          <Fade in timeout={1000}>
            <Card sx={{ 
              height: 420, 
              background: `linear-gradient(135deg, ${alpha(theme.palette.background.paper, 0.95)}, ${alpha(theme.palette.background.default, 0.95)})`,
              backdropFilter: 'blur(10px)',
              border: selectedChart === 'lending' 
                ? `2px solid ${theme.palette.primary.main}` 
                : `1px solid ${alpha(theme.palette.primary.main, 0.2)}`,
              borderRadius: 3,
              boxShadow: selectedChart === 'lending'
                ? `0 12px 48px ${alpha(theme.palette.primary.main, 0.35)}`
                : `0 8px 32px ${alpha(theme.palette.primary.main, 0.15)}`,
              transition: 'all 0.3s ease',
              cursor: 'pointer',
              transform: selectedChart === 'lending' ? 'scale(1.02)' : 'scale(1)',
              '&:hover': {
                transform: selectedChart === 'lending' ? 'scale(1.02)' : 'translateY(-5px)',
                boxShadow: `0 12px 48px ${alpha(theme.palette.primary.main, 0.25)}`
              }
            }}
            onClick={() => handleChartClick('lending')}
            >
              <CardContent sx={{ height: '100%', p: 3 }}>
                {chartData.lendingTrends ? (
                  <Line 
                    key={`lending-${animationKey}`}
                    data={prepareLendingTrendData(chartData.lendingTrends)} 
                    options={getEnhancedLineOptions('Lending Trends', '📈')} 
                  />
                ) : (
                  <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
                    <Typography>No lending data available</Typography>
                  </Box>
                )}
              </CardContent>
            </Card>
          </Fade>
        </Grid>

        {/* Stock Levels */}
        <Grid item xs={12} lg={6}>
          <Zoom in timeout={1500}>
            <Card sx={{ 
              height: 420,
              background: `linear-gradient(135deg, ${alpha(theme.palette.background.paper, 0.95)}, ${alpha(theme.palette.background.default, 0.95)})`,
              backdropFilter: 'blur(10px)',
              border: selectedChart === 'stock' 
                ? `2px solid ${theme.palette.secondary.main}` 
                : `1px solid ${alpha(theme.palette.secondary.main, 0.2)}`,
              borderRadius: 3,
              boxShadow: selectedChart === 'stock'
                ? `0 12px 48px ${alpha(theme.palette.secondary.main, 0.35)}`
                : `0 8px 32px ${alpha(theme.palette.secondary.main, 0.15)}`,
              transition: 'all 0.3s ease',
              cursor: 'pointer',
              transform: selectedChart === 'stock' ? 'scale(1.02)' : 'scale(1)',
              '&:hover': {
                transform: selectedChart === 'stock' ? 'scale(1.02)' : 'translateY(-5px)',
                boxShadow: `0 12px 48px ${alpha(theme.palette.secondary.main, 0.25)}`
              }
            }}
            onClick={() => handleChartClick('stock')}
            >
              <CardContent sx={{ height: '100%', p: 3 }}>
                {chartData.stockLevels ? (
                  <Doughnut 
                    key={`stock-${animationKey}`}
                    data={prepareStockLevelData(chartData.stockLevels)} 
                    options={getEnhancedPieOptions('Stock Levels', '📦')} 
                  />
                ) : (
                  <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
                    <Typography>No stock data available</Typography>
                  </Box>
                )}
              </CardContent>
            </Card>
          </Zoom>
        </Grid>

        {/* Department Stats */}
        <Grid item xs={12} lg={6}>
          <Fade in timeout={2000}>
            <Card sx={{ 
              height: 420,
              background: `linear-gradient(135deg, ${alpha(theme.palette.background.paper, 0.95)}, ${alpha(theme.palette.background.default, 0.95)})`,
              backdropFilter: 'blur(10px)',
              border: `1px solid ${alpha(theme.palette.success.main, 0.2)}`,
              borderRadius: 3,
              boxShadow: `0 8px 32px ${alpha(theme.palette.success.main, 0.15)}`,
              transition: 'transform 0.3s ease, box-shadow 0.3s ease',
              '&:hover': {
                transform: 'translateY(-5px)',
                boxShadow: `0 12px 48px ${alpha(theme.palette.success.main, 0.25)}`
              }
            }}>
              <CardContent sx={{ height: '100%', p: 3 }}>
                {chartData.departmentStats ? (
                  <Bar 
                    data={prepareDepartmentData(chartData.departmentStats)} 
                    options={getEnhancedBarOptions('Department Statistics', '🏢')} 
                  />
                ) : (
                  <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
                    <Typography>No department data available</Typography>
                  </Box>
                )}
              </CardContent>
            </Card>
          </Fade>
        </Grid>

        {/* Weekly Activity */}
        <Grid item xs={12} lg={6}>
          <Zoom in timeout={2500}>
            <Card sx={{ 
              height: 420,
              background: `linear-gradient(135deg, ${alpha(theme.palette.background.paper, 0.95)}, ${alpha(theme.palette.background.default, 0.95)})`,
              backdropFilter: 'blur(10px)',
              border: `1px solid ${alpha(theme.palette.warning.main, 0.2)}`,
              borderRadius: 3,
              boxShadow: `0 8px 32px ${alpha(theme.palette.warning.main, 0.15)}`,
              transition: 'transform 0.3s ease, box-shadow 0.3s ease',
              '&:hover': {
                transform: 'translateY(-5px)',
                boxShadow: `0 12px 48px ${alpha(theme.palette.warning.main, 0.25)}`
              }
            }}>
              <CardContent sx={{ height: '100%', p: 3 }}>
                {chartData.weeklyActivity ? (
                  <Line 
                    data={prepareActivityData(chartData.weeklyActivity)} 
                    options={getEnhancedLineOptions('Weekly Activity', '📊')} 
                  />
                ) : (
                  <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
                    <Typography>No activity data available</Typography>
                  </Box>
                )}
              </CardContent>
            </Card>
          </Zoom>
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

export default LivelyAnalyticsDashboard;