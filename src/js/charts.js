import { api } from './api.js';

// Initialize charts with API data
let trendChartInstance = null;
let categoryChartInstance = null;

// Function to initialize and update trend chart
async function initTrendChart() {
    try {
        const trendsData = await api.getMonthlyTrends(6);
        
        const ctx = document.getElementById('trendChart').getContext('2d');
        
        // Destroy previous chart if it exists
        if (trendChartInstance) {
            trendChartInstance.destroy();
        }

        trendChartInstance = new Chart(ctx, {
            type: 'line',
            data: {
                labels: trendsData.map(t => {
                    const date = new Date(t.month + '-01');
                    return date.toLocaleDateString('en-US', { month: 'short', year: '2-digit' });
                }),
                datasets: [{
                    label: 'Monthly Spending (ZAR)',
                    data: trendsData.map(t => t.totalSpent),
                    borderColor: '#d97706',
                    backgroundColor: 'rgba(217, 119, 6, 0.1)',
                    fill: true,
                    tension: 0.4,
                    pointRadius: 4,
                    pointBackgroundColor: '#d97706',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: true,
                        labels: {
                            color: '#2d3748',
                            font: { size: 12 }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: { color: 'rgba(0, 0, 0, 0.05)' },
                        ticks: {
                            callback: function(value) {
                                return 'R' + value.toLocaleString();
                            }
                        }
                    },
                    x: {
                        grid: { display: false },
                        ticks: {
                            color: '#2d3748'
                        }
                    }
                }
            }
        });
    } catch (error) {
        console.error('Error initializing trend chart:', error);
    }
}

// Function to initialize and update category chart
async function initCategoryChart() {
    try {
        const categoryData = await api.getSpendingByCategory();
        
        const ctx = document.getElementById('categoryChart').getContext('2d');
        
        // Destroy previous chart if it exists
        if (categoryChartInstance) {
            categoryChartInstance.destroy();
        }

        categoryChartInstance = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: categoryData.categories.map(c => c.name),
                datasets: [{
                    data: categoryData.categories.map(c => c.amount),
                    backgroundColor: categoryData.categories.map(c => c.color),
                    hoverOffset: 10,
                    borderWidth: 2,
                    borderColor: '#ffffff'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            usePointStyle: true,
                            padding: 15,
                            color: '#2d3748',
                            font: { size: 11 }
                        }
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                const category = categoryData.categories[context.dataIndex];
                                return ` ${category.name}: R${context.raw.toFixed(2)} (${category.percentage}%)`;
                            }
                        }
                    }
                },
                cutout: '65%'
            }
        });
    } catch (error) {
        console.error('Error initializing category chart:', error);
    }
}

// Export functions for external use
export { initTrendChart, initCategoryChart };

// Initialize charts when page loads
document.addEventListener('DOMContentLoaded', () => {
    // Add a small delay to ensure DOM is ready
    setTimeout(() => {
        initTrendChart();
        initCategoryChart();
    }, 100);
});