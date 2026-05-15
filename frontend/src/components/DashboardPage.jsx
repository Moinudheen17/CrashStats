import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Bar, Doughnut, Pie, Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { useTheme } from '../context/ThemeContext';
import { getTheme } from '../styles/theme';
import ExportMenu from './ExportMenu';
import { createExportNotification } from '../utils/notificationUtils';

// Helper function to convert hex color to RGB
const hexToRgb = (hex) => {
  // Remove the # if present
  hex = hex.replace('#', '');

  // Parse the hex values
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);

  return `${r}, ${g}, ${b}`;
};

// Register the chart components
ChartJS.register(
  ArcElement,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

function DashboardPage() {
  const { isDarkMode } = useTheme();
  const currentTheme = getTheme(isDarkMode);

  const [chartData, setChartData] = useState({
    severityData: { labels: [], datasets: [] },
    locationData: { labels: [], datasets: [] },
    causeData: { labels: [], datasets: [] },
    timeSeriesData: { labels: [], datasets: [] },
    vehicleTypeData: { labels: [], datasets: [] },
    weatherData: { labels: [], datasets: [] }
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [stats, setStats] = useState({
    totalAccidents: 0,
    severeAccidents: 0,
    recentAccidents: 0,
    accidents: [] // Store the raw accident data for export
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await axios.get('http://localhost:5000/api/accidents');
        const data = response.data;

        if (data.length === 0) {
          setError('No accident data available');
          setLoading(false);
          return;
        }

        // Calculate stats
        const totalAccidents = data.length;
        const severeAccidents = data.filter(accident => accident.severity === 'Severe').length;

        // Count accidents in the last 30 days
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
        const recentAccidents = data.filter(accident => {
          const accidentDate = new Date(accident.date);
          return accidentDate >= thirtyDaysAgo;
        }).length;

        setStats({
          totalAccidents,
          severeAccidents,
          recentAccidents,
          accidents: data // Store the raw data for export
        });

        // Prepare chart data
        // 1. Severity data
        const severityCounts = data.reduce((acc, curr) => {
          acc[curr.severity] = (acc[curr.severity] || 0) + 1;
          return acc;
        }, {});

        const severityData = {
          labels: Object.keys(severityCounts),
          datasets: [
            {
              label: 'Accidents by Severity',
              data: Object.values(severityCounts),
              backgroundColor: [
                currentTheme.colors.primary,    // Deep blue
                currentTheme.colors.accent,     // Light blue
                currentTheme.colors.secondary   // Vibrant red
              ],
              borderRadius: 6,
              barThickness: 30,
              borderColor: 'rgba(255, 255, 255, 0.5)',
              borderWidth: 1,
            },
          ],
        };

        // 2. Location data
        const locationCounts = data.reduce((acc, curr) => {
          acc[curr.location] = (acc[curr.location] || 0) + 1;
          return acc;
        }, {});

        // Limit to top 5 locations
        const sortedLocations = Object.entries(locationCounts)
          .sort((a, b) => b[1] - a[1])
          .slice(0, 5);

        const otherLocations = Object.entries(locationCounts)
          .sort((a, b) => b[1] - a[1])
          .slice(5)
          .reduce((sum, curr) => sum + curr[1], 0);

        const finalLocations = [...sortedLocations];
        if (otherLocations > 0) {
          finalLocations.push(['Other Locations', otherLocations]);
        }

        const locationData = {
          labels: finalLocations.map(([location]) => location),
          datasets: [
            {
              label: 'Accidents by Location',
              data: finalLocations.map(([_, count]) => count),
              backgroundColor: [
                currentTheme.colors.primary,
                currentTheme.colors.secondary,
                currentTheme.colors.accent,
                currentTheme.colors.crash.blue,
                currentTheme.colors.crash.red,
                currentTheme.colors.crash.dark
              ],
              borderWidth: 1,
              borderColor: 'rgba(255, 255, 255, 0.8)',
            },
          ],
        };

        // 3. Cause data
        const causeCounts = data.reduce((acc, curr) => {
          acc[curr.cause] = (acc[curr.cause] || 0) + 1;
          return acc;
        }, {});

        // Limit to top 5 causes
        const sortedCauses = Object.entries(causeCounts)
          .sort((a, b) => b[1] - a[1])
          .slice(0, 5);

        const otherCauses = Object.entries(causeCounts)
          .sort((a, b) => b[1] - a[1])
          .slice(5)
          .reduce((sum, curr) => sum + curr[1], 0);

        const finalCauses = [...sortedCauses];
        if (otherCauses > 0) {
          finalCauses.push(['Other Causes', otherCauses]);
        }

        const causeData = {
          labels: finalCauses.map(([cause]) => cause),
          datasets: [
            {
              label: 'Accidents by Cause',
              data: finalCauses.map(([_, count]) => count),
              backgroundColor: [
                currentTheme.colors.secondary,
                currentTheme.colors.primary,
                currentTheme.colors.accent,
                currentTheme.colors.crash.red,
                currentTheme.colors.crash.blue,
                currentTheme.colors.highlight
              ],
              borderWidth: 1,
              borderColor: 'rgba(255, 255, 255, 0.8)',
            },
          ],
        };

        // 4. Time Series Data (Accidents by Month)
        const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        const currentYear = new Date().getFullYear();

        // Initialize counts for each month
        const monthlyCounts = Array(12).fill(0);

        // Count accidents by month for the current year
        data.forEach(accident => {
          const accidentDate = new Date(accident.date);
          if (accidentDate.getFullYear() === currentYear) {
            monthlyCounts[accidentDate.getMonth()]++;
          }
        });

        const timeSeriesData = {
          labels: monthNames,
          datasets: [
            {
              label: 'Accidents by Month',
              data: monthlyCounts,
              borderColor: currentTheme.colors.primary,
              backgroundColor: `rgba(${hexToRgb(currentTheme.colors.primary)}, 0.2)`,
              tension: 0.4,
              fill: true,
              pointBackgroundColor: currentTheme.colors.primary,
              pointBorderColor: '#fff',
              pointHoverBackgroundColor: '#fff',
              pointHoverBorderColor: currentTheme.colors.primary,
              pointRadius: 4,
              pointHoverRadius: 6,
            }
          ]
        };

        // 5. Vehicle Type Data
        const vehicleTypeCounts = data.reduce((acc, curr) => {
          // Extract vehicle type from description or use a default field
          // This is a placeholder - adjust based on your actual data structure
          const vehicleType = curr.vehicleType || 'Unknown';
          acc[vehicleType] = (acc[vehicleType] || 0) + 1;
          return acc;
        }, {});

        // Sort and limit to top vehicle types
        const sortedVehicleTypes = Object.entries(vehicleTypeCounts)
          .sort((a, b) => b[1] - a[1])
          .slice(0, 5);

        const vehicleTypeData = {
          labels: sortedVehicleTypes.map(([type]) => type),
          datasets: [
            {
              label: 'Accidents by Vehicle Type',
              data: sortedVehicleTypes.map(([_, count]) => count),
              backgroundColor: [
                currentTheme.colors.primary,
                currentTheme.colors.secondary,
                currentTheme.colors.accent,
                currentTheme.colors.success,
                currentTheme.colors.warning,
              ],
              borderWidth: 1,
              borderColor: isDarkMode ? 'rgba(255, 255, 255, 0.8)' : 'rgba(0, 0, 0, 0.1)',
            }
          ]
        };

        // 6. Weather Conditions Data
        // Define fixed weather conditions to avoid empty or problematic data
        const weatherTypes = ['Clear', 'Rain', 'Snow', 'Fog', 'Wind', 'Unknown'];

        // Initialize with zeros to ensure we have data for all types
        const weatherCounts = weatherTypes.reduce((acc, type) => {
          acc[type] = 0;
          return acc;
        }, {});

        // Count actual weather data
        data.forEach(accident => {
          // Extract weather from description or use a default field
          const weather = accident.weather || 'Unknown';
          // Map to one of our predefined types or use 'Unknown'
          const mappedWeather = weatherTypes.includes(weather) ? weather : 'Unknown';
          weatherCounts[mappedWeather]++;
        });

        const weatherData = {
          labels: weatherTypes,
          datasets: [
            {
              label: 'Accidents by Weather',
              data: weatherTypes.map(type => weatherCounts[type]),
              backgroundColor: weatherTypes.map((_, index) => {
                // Generate colors based on the theme
                const colors = [
                  currentTheme.colors.primary,
                  currentTheme.colors.secondary,
                  currentTheme.colors.accent,
                  currentTheme.colors.success,
                  currentTheme.colors.warning,
                  currentTheme.colors.info
                ];
                return colors[index % colors.length];
              }),
              borderColor: isDarkMode ? 'rgba(255, 255, 255, 0.2)' : 'rgba(0, 0, 0, 0.1)',
              borderWidth: 1,
              borderRadius: 4,
              barThickness: 30,
            }
          ]
        };

        setChartData({
          severityData,
          locationData,
          causeData,
          timeSeriesData,
          vehicleTypeData,
          weatherData
        });

        setLoading(false);
        setError(null);
      } catch (error) {
        console.error('Error fetching data:', error);
        setError('Failed to load dashboard data');
        setLoading(false);
      }
    };

    fetchData();

    // Cleanup function to destroy all charts when component unmounts
    return () => {
      // Get all chart instances and destroy them
      const chartInstances = Object.values(ChartJS.instances);
      chartInstances.forEach(chart => {
        chart.destroy();
      });
      console.log('Cleaned up chart instances on unmount');
    };
  }, []); // Only run once on component mount

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: currentTheme.colors.text.primary,
          font: {
            size: 12,
            family: currentTheme.typography.fontFamily
          },
          padding: 20,
          usePointStyle: true,
          boxWidth: 8
        },
      },
      tooltip: {
        backgroundColor: isDarkMode ? 'rgba(30, 30, 30, 0.8)' : 'rgba(0, 0, 0, 0.7)',
        titleFont: {
          size: 14,
          family: currentTheme.typography.fontFamily
        },
        bodyFont: {
          size: 13,
          family: currentTheme.typography.fontFamily
        },
        padding: 12,
        cornerRadius: 6,
        titleColor: isDarkMode ? '#e0e0e0' : '#ffffff',
        bodyColor: isDarkMode ? '#cccccc' : '#ffffff',
      },
      title: {
        display: true,
        color: currentTheme.colors.text.primary,
        font: {
          size: 16,
          family: currentTheme.typography.fontFamily,
          weight: 'bold'
        },
        padding: {
          top: 10,
          bottom: 20
        }
      }
    },
    scales: {
      x: {
        ticks: {
          color: currentTheme.colors.text.secondary,
        },
        grid: {
          color: isDarkMode ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)',
        }
      },
      y: {
        ticks: {
          color: currentTheme.colors.text.secondary,
        },
        grid: {
          color: isDarkMode ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)',
        }
      }
    }
  };

  // Update chart colors when theme changes and handle cleanup
  useEffect(() => {
    // We don't need to do anything here - the key prop on charts will cause them to re-render
    // when isDarkMode changes, and they'll use the current theme colors
    console.log('Theme changed, charts will re-render with new colors');

    // Cleanup function to destroy all charts when component unmounts
    return () => {
      // Get all chart instances and destroy them
      const chartInstances = Object.values(ChartJS.instances);
      chartInstances.forEach(chart => {
        chart.destroy();
      });
      console.log('Cleaned up chart instances');
    };
  }, [isDarkMode, currentTheme]);

  const handleExportComplete = (exportType) => {
    console.log(`Export to ${exportType} completed`);
    // Notification is created in the ExportMenu component
  };

  // Get styles with current theme
  const dashboardStyles = getStyles(currentTheme);

  return (
    <div style={dashboardStyles.container}>
      <div style={dashboardStyles.headerRow}>
        <div>
          <h1 style={dashboardStyles.pageTitle}>Dashboard</h1>
          <p style={dashboardStyles.pageSubtitle}>Overview of accident statistics and analytics</p>
        </div>
        <ExportMenu
          accidents={loading || error ? [] : stats.accidents || []}
          stats={stats}
          onExportComplete={handleExportComplete}
        />
      </div>

      {loading ? (
        <div style={dashboardStyles.loadingContainer}>
          <div style={dashboardStyles.loadingSpinner}></div>
          <p style={dashboardStyles.loadingText}>Loading dashboard data...</p>
        </div>
      ) : error ? (
        <div style={dashboardStyles.errorContainer}>
          <p style={dashboardStyles.errorText}>{error}</p>
        </div>
      ) : (
        <>
          {/* Stats Cards */}
          <div style={dashboardStyles.statsContainer}>
            <div style={dashboardStyles.statCard}>
              <div style={dashboardStyles.statIcon}>📊</div>
              <div style={dashboardStyles.statContent}>
                <h3 style={dashboardStyles.statValue}>{stats.totalAccidents}</h3>
                <p style={dashboardStyles.statLabel}>Total Accidents</p>
              </div>
            </div>

            <div style={dashboardStyles.statCard}>
              <div style={dashboardStyles.statIcon}>⚠️</div>
              <div style={dashboardStyles.statContent}>
                <h3 style={dashboardStyles.statValue}>{stats.severeAccidents}</h3>
                <p style={dashboardStyles.statLabel}>Severe Accidents</p>
              </div>
            </div>

            <div style={dashboardStyles.statCard}>
              <div style={dashboardStyles.statIcon}>📅</div>
              <div style={dashboardStyles.statContent}>
                <h3 style={dashboardStyles.statValue}>{stats.recentAccidents}</h3>
                <p style={dashboardStyles.statLabel}>Last 30 Days</p>
              </div>
            </div>
          </div>

          {/* Charts */}
          <div style={dashboardStyles.chartsContainer}>
            {/* First Row - Time Series Chart */}
            <div style={dashboardStyles.chartCard}>
              <h3 style={dashboardStyles.chartTitle}>Accidents by Month</h3>
              <div style={dashboardStyles.chartWrapper}>
                <Line
                  key={`time-series-${isDarkMode ? 'dark' : 'light'}`}
                  data={chartData.timeSeriesData}
                  options={{
                    ...chartOptions,
                    plugins: {
                      ...chartOptions.plugins,
                      title: {
                        ...chartOptions.plugins.title,
                        text: `Monthly Accidents (${new Date().getFullYear()})`
                      }
                    }
                  }}
                />
              </div>
            </div>

            {/* Second Row - Severity Bar Chart */}
            <div style={dashboardStyles.chartCard}>
              <h3 style={dashboardStyles.chartTitle}>Accidents by Severity</h3>
              <div style={dashboardStyles.chartWrapper}>
                <Bar
                  key={`severity-${isDarkMode ? 'dark' : 'light'}`}
                  data={chartData.severityData}
                  options={{
                    ...chartOptions,
                    plugins: {
                      ...chartOptions.plugins,
                      title: {
                        ...chartOptions.plugins.title,
                        text: 'Distribution by Severity Level'
                      }
                    }
                  }}
                />
              </div>
            </div>

            {/* Third Row - Two Charts Side by Side */}
            <div style={dashboardStyles.chartRow}>
              <div style={dashboardStyles.chartCard}>
                <h3 style={dashboardStyles.chartTitle}>Location Distribution</h3>
                <div style={dashboardStyles.chartWrapper}>
                  <Doughnut
                    key={`location-${isDarkMode ? 'dark' : 'light'}`}
                    data={chartData.locationData}
                    options={{
                      ...chartOptions,
                      plugins: {
                        ...chartOptions.plugins,
                        title: {
                          ...chartOptions.plugins.title,
                          text: 'Accidents by Location'
                        }
                      }
                    }}
                  />
                </div>
              </div>

              <div style={dashboardStyles.chartCard}>
                <h3 style={dashboardStyles.chartTitle}>Accident Causes</h3>
                <div style={dashboardStyles.chartWrapper}>
                  <Pie
                    key={`cause-${isDarkMode ? 'dark' : 'light'}`}
                    data={chartData.causeData}
                    options={{
                      ...chartOptions,
                      plugins: {
                        ...chartOptions.plugins,
                        title: {
                          ...chartOptions.plugins.title,
                          text: 'Distribution by Cause'
                        }
                      }
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Fourth Row - Two Charts Side by Side */}
            <div style={dashboardStyles.chartRow}>
              <div style={dashboardStyles.chartCard}>
                <h3 style={dashboardStyles.chartTitle}>Vehicle Types</h3>
                <div style={dashboardStyles.chartWrapper}>
                  <Pie
                    key={`vehicle-${isDarkMode ? 'dark' : 'light'}`}
                    data={chartData.vehicleTypeData}
                    options={{
                      ...chartOptions,
                      plugins: {
                        ...chartOptions.plugins,
                        title: {
                          ...chartOptions.plugins.title,
                          text: 'Accidents by Vehicle Type'
                        }
                      }
                    }}
                  />
                </div>
              </div>

              <div style={dashboardStyles.chartCard}>
                <h3 style={dashboardStyles.chartTitle}>Weather Conditions</h3>
                <div style={dashboardStyles.chartWrapper}>
                  <Bar
                    key={`weather-${isDarkMode ? 'dark' : 'light'}`}
                    data={chartData.weatherData}
                    options={{
                      ...chartOptions,
                      plugins: {
                        ...chartOptions.plugins,
                        title: {
                          ...chartOptions.plugins.title,
                          text: 'Accidents by Weather Condition'
                        }
                      },
                      scales: {
                        x: {
                          ticks: {
                            color: currentTheme.colors.text.secondary,
                          },
                          grid: {
                            display: false
                          }
                        },
                        y: {
                          ticks: {
                            color: currentTheme.colors.text.secondary,
                          },
                          grid: {
                            color: isDarkMode ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)',
                          }
                        }
                      }
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

// Define styles as a function that takes the current theme
const getStyles = (theme) => ({
  container: {
    backgroundColor: theme.colors.background.default,
    padding: '30px',
    width: '100%',
    color: theme.colors.text.primary,
  },
  headerRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '30px',
  },
  pageTitle: {
    fontSize: '28px',
    fontWeight: 700,
    color: theme.colors.text.primary,
    marginBottom: '8px',
  },
  pageSubtitle: {
    fontSize: '16px',
    color: theme.colors.text.secondary,
    marginBottom: '0',
  },
  loadingContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '60px 0',
  },
  loadingSpinner: {
    width: '40px',
    height: '40px',
    border: `4px solid ${theme.type === 'dark' ? 'rgba(255, 255, 255, 0.1)' : 'rgba(63, 81, 181, 0.1)'}`,
    borderRadius: '50%',
    borderTop: `4px solid ${theme.colors.primary}`,
    animation: 'spin 1s linear infinite',
    marginBottom: '20px',
  },
  loadingText: {
    fontSize: '16px',
    color: theme.colors.text.secondary,
  },
  errorContainer: {
    padding: '60px 0',
    textAlign: 'center',
  },
  errorText: {
    color: theme.colors.error,
    fontSize: '16px',
  },
  statsContainer: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '20px',
    marginBottom: '30px',
  },
  statCard: {
    backgroundColor: theme.colors.background.paper,
    borderRadius: theme.borderRadius.large,
    boxShadow: theme.shadows.small,
    padding: '20px',
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    border: theme.type === 'dark' ? '1px solid rgba(255, 255, 255, 0.05)' : '1px solid rgba(0, 0, 0, 0.05)',
  },
  statIcon: {
    fontSize: '32px',
    background: `linear-gradient(135deg, ${theme.colors.primary} 0%, ${theme.colors.secondary} 100%)`,
    color: 'white',
    width: '60px',
    height: '60px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: theme.type === 'dark' ? '0 4px 8px rgba(0, 0, 0, 0.3)' : '0 4px 8px rgba(0, 0, 0, 0.1)',
  },
  statContent: {
    flex: 1,
  },
  statValue: {
    fontSize: '24px',
    fontWeight: 700,
    background: `linear-gradient(135deg, ${theme.colors.primary} 0%, ${theme.colors.secondary} 100%)`,
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    marginBottom: '4px',
  },
  statLabel: {
    fontSize: '14px',
    color: theme.colors.text.secondary,
    margin: 0,
  },
  chartsContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '30px',
    width: '100%',
  },
  chartRow: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
    gap: '30px',
    width: '100%',
  },
  chartCard: {
    backgroundColor: theme.colors.background.paper,
    borderRadius: theme.borderRadius.large,
    boxShadow: theme.shadows.medium,
    padding: '20px',
    marginBottom: '20px',
    border: theme.type === 'dark' ? '1px solid rgba(255, 255, 255, 0.05)' : '1px solid rgba(0, 0, 0, 0.05)',
    position: 'relative',
    overflow: 'hidden',
    '&::before': {
      content: '""',
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '4px',
      background: `linear-gradient(to right, ${theme.colors.primary}, ${theme.colors.secondary})`,
    },
  },
  chartTitle: {
    fontSize: '18px',
    fontWeight: 600,
    color: theme.colors.text.primary,
    marginBottom: '20px',
    textAlign: 'center',
  },
  chartWrapper: {
    height: '300px',
    position: 'relative',
  },
});

export default DashboardPage;
