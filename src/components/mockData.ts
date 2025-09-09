import { months } from './helper/Utils';

const labels = months({ count: 7 });

export const lineChartData = {
    labels: months({ count: 12 }),
    datasets: [
        {
            label: 'Transactions',
            data: [65, 59, 80, 81, 56, 55, 60, 49, 112, 72, 52, 43],
            fill: false,
            borderColor: 'rgb(75, 192,192)',
            tension: 0.1,
        },
    ],
};

export const doughnutChartData1 = {
    labels: ['Premium', 'Standard', 'Basic'],
    datasets: [
        {
            label: 'User Types',
            data: [45, 35, 20],
            backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56'],
            hoverOffset: 4,
        },
    ],
};

export const doughnutChartData2 = {
    labels: ['Mobile', 'Desktop', 'Tablet'],
    datasets: [
        {
            label: 'Device Types',
            data: [60, 30, 10],
            backgroundColor: ['#4BC0C0', '#9966FF', '#FF9F40'],
            hoverOffset: 4,
        },
    ],
};

export const doughnutChartData3 = {
    labels: ['Credit Card', 'PayPal', 'Bank Transfer'],
    datasets: [
        {
            label: 'Payment Methods',
            data: [55, 25, 20],
            backgroundColor: ['#FF6384', '#C9CBCF', '#4BC0C0'],
            hoverOffset: 4,
        },
    ],
};

export const doughnutChartData4 = {
    labels: ['North', 'South', 'East', 'West'],
    datasets: [
        {
            label: 'Regions',
            data: [40, 25, 20, 15],
            backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0'],
            hoverOffset: 4,
        },
    ],
};