import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Bar, Doughnut, Pie } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import theme from '../styles/theme';

ChartJS.register(
  ArcElement,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const AccidentChart = () => {
  const [barData, setBarData] = useState({ labels: [], datasets: [] });
  const [doughnutData, setDoughnutData] = useState({ labels: [], datasets: [] });
  const [pieData, setPieData] = useState({ labels: [], datasets: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    axios.get('http://localhost:5000/api/accidents')
      .then((response) => {
        const data = response.data;

        if (data.length === 0) {
          setError('No accident data available');
          setLoading(false);
          return;
        }

        // Bar: Accidents by Severity
        const severityCounts = data.reduce((acc, curr) => {
          acc[curr.severity] = (acc[curr.severity] || 0) + 1;
          return acc;
        }, {});

        setBarData({
          labels: Object.keys(severityCounts),
          datasets: [
            {
              label: 'Accidents by Severity',
              data: Object.values(severityCounts),
              backgroundColor: [
                theme.colors.info,
                theme.colors.warning,
                theme.colors.error
              ],
              borderRadius: 6,
              barThickness: 30,
              borderColor: 'rgba(255, 255, 255, 0.5)',
              borderWidth: 1,
            },
          ],
        });

        // Doughnut: Percentage by Location
        const locationCounts = data.reduce((acc, curr) => {
          acc[curr.location] = (acc[curr.location] || 0) + 1;
          return acc;
        }, {});

        // Limit to top 5 locations for better visualization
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

        const total = finalLocations.reduce((sum, [_, count]) => sum + count, 0);
        const percentages = finalLocations.map(([_, count]) =>
          ((count / total) * 100).toFixed(1)
        );

        setDoughnutData({
          labels: finalLocations.map(([location]) => location),
          datasets: [
            {
              label: 'Accidents by Location (%)',
              data: percentages,
              backgroundColor: [
                '#3f51b5', '#f50057', '#4caf50', '#ff9800', '#2196f3', '#9c27b0'
              ],
              borderWidth: 1,
              borderColor: 'rgba(255, 255, 255, 0.8)',
            },
          ],
        });

        // Pie: Accidents by Cause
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

        setPieData({
          labels: finalCauses.map(([cause]) => cause),
          datasets: [
            {
              label: 'Accidents by Cause',
              data: finalCauses.map(([_, count]) => count),
              backgroundColor: [
                '#e91e63', '#9c27b0', '#673ab7', '#3f51b5', '#2196f3', '#03a9f4'
              ],
              borderWidth: 1,
              borderColor: 'rgba(255, 255, 255, 0.8)',
            },
          ],
        });

        setLoading(false);
        setError(null);
      })
      .catch((error) => {
        console.error('Error fetching accident data:', error);
        setError('Failed to load chart data');
        setLoading(false);
      });
  }, []);

  const baseOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: theme.colors.text.primary,
          font: {
            size: 12,
            family: theme.typography.fontFamily
          },
          padding: 20,
          usePointStyle: true,
          boxWidth: 8
        },
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
        titleFont: {
          size: 14,
          family: theme.typography.fontFamily
        },
        bodyFont: {
          size: 13,
          family: theme.typography.fontFamily
        },
        padding: 12,
        cornerRadius: 6,
        callbacks: {
          label: (ctx) => {
            if (ctx.chart.config.type === 'doughnut') {
              return `${ctx.label}: ${ctx.raw}%`;
            }
            return `${ctx.label}: ${ctx.raw}`;
          },
        },
      },
      title: {
        display: true,
        font: {
          size: 16,
          family: theme.typography.fontFamily,
          weight: 'bold'
        },
        padding: {
          top: 10,
          bottom: 20
        }
      }
    },
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Accident Analytics</h2>

      {loading ? (
        <div style={styles.loadingContainer}>
          <p style={styles.loadingText}>Loading chart data...</p>
        </div>
      ) : error ? (
        <div style={styles.errorContainer}>
          <p style={styles.errorText}>{error}</p>
        </div>
      ) : (
        <div style={styles.chartsContainer}>
          <div style={styles.chartCard}>
            <h3 style={styles.chartTitle}>Accidents by Severity</h3>
            <div style={styles.chartWrapper}>
              <Bar
                data={barData}
                options={{
                  ...baseOptions,
                  plugins: {
                    ...baseOptions.plugins,
                    title: {
                      ...baseOptions.plugins.title,
                      text: 'Distribution by Severity Level'
                    }
                  }
                }}
              />
            </div>
          </div>

          <div style={styles.chartRow}>
            <div style={styles.chartCard}>
              <h3 style={styles.chartTitle}>Location Distribution</h3>
              <div style={styles.chartWrapper}>
                <Doughnut
                  data={doughnutData}
                  options={{
                    ...baseOptions,
                    plugins: {
                      ...baseOptions.plugins,
                      title: {
                        ...baseOptions.plugins.title,
                        text: 'Accidents by Location (%)'
                      }
                    }
                  }}
                />
              </div>
            </div>

            <div style={styles.chartCard}>
              <h3 style={styles.chartTitle}>Accident Causes</h3>
              <div style={styles.chartWrapper}>
                <Pie
                  data={pieData}
                  options={{
                    ...baseOptions,
                    plugins: {
                      ...baseOptions.plugins,
                      title: {
                        ...baseOptions.plugins.title,
                        text: 'Distribution by Cause'
                      }
                    }
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    backgroundColor: theme.colors.background.paper,
    borderRadius: theme.borderRadius.large,
    boxShadow: theme.shadows.medium,
    padding: '30px',
    margin: '0 auto',
    maxWidth: '1000px',
  },
  title: {
    fontSize: '24px',
    fontWeight: 600,
    color: theme.colors.primary,
    marginBottom: '24px',
    textAlign: 'center',
  },
  chartsContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '30px',
  },
  chartRow: {
    display: 'flex',
    gap: '30px',
    flexWrap: 'wrap',
  },
  chartCard: {
    flex: 1,
    minWidth: '300px',
    backgroundColor: 'white',
    borderRadius: theme.borderRadius.medium,
    padding: '20px',
    boxShadow: theme.shadows.small,
    border: `1px solid ${theme.colors.border}`,
  },
  chartTitle: {
    fontSize: '18px',
    fontWeight: 500,
    color: theme.colors.text.primary,
    marginBottom: '16px',
    textAlign: 'center',
  },
  chartWrapper: {
    height: '300px',
    position: 'relative',
  },
  loadingContainer: {
    padding: '60px 0',
    textAlign: 'center',
  },
  loadingText: {
    color: theme.colors.text.secondary,
    fontSize: '16px',
  },
  errorContainer: {
    padding: '60px 0',
    textAlign: 'center',
  },
  errorText: {
    color: theme.colors.error,
    fontSize: '16px',
  },
};

export default AccidentChart;
