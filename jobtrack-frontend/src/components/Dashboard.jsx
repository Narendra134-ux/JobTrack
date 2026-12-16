import { useState, useEffect } from 'react';
import DashboardService from '../services/DashboardService';

function Dashboard({ applications = [] }) {

    const [dashboard, setDashboard] = useState({});
    const [interviews, setInterviews] = useState([]);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        let active = true;

        const loadDashboard = async () => {

            setLoading(true);
            setError('');

            try {

                const [statsResponse, interviewsResponse] =
                    await Promise.all([
                        DashboardService.getDashboardStats(),
                        DashboardService.getUpcomingInterviews()
                    ]);

                if (!Array.isArray(interviewsResponse.data)) {
                    throw new Error('Invalid interview API response');
                }

                if (active) {
                    setDashboard(statsResponse.data);
                    setInterviews(interviewsResponse.data);
                }

            } catch (err) {

                if (active) {
                    setError('Unable to load dashboard statistics.');
                }

            } finally {

                if (active) {
                    setLoading(false);
                }
            }
        };

        loadDashboard();

        return () => {
            active = false;
        };

    }, [applications]);

    const total = dashboard.totalApplications ?? 0;

    // Dashboard statistics

    const stats = [
        {
            title: 'Total Applications',
            count: total,
            color: '#4f46e5',
            background: '#eef2ff',
            icon: 'bi-briefcase'
        },
        {
            title: 'Applied',
            count: dashboard.applied ?? 0,
            color: '#0ea5e9',
            background: '#e0f2fe',
            icon: 'bi-send'
        },
        {
            title: 'Interviews',
            count: dashboard.interviews ?? 0,
            color: '#f59e0b',
            background: '#fef3c7',
            icon: 'bi-calendar-event'
        },
        {
            title: 'Offered',
            count: dashboard.offered ?? 0,
            color: '#8b5cf6',
            background: '#ede9fe',
            icon: 'bi-award'
        },
        {
            title: 'Selected',
            count: dashboard.selected ?? 0,
            color: '#10b981',
            background: '#d1fae5',
            icon: 'bi-check-circle'
        },
        {
            title: 'Rejected',
            count: dashboard.rejected ?? 0,
            color: '#ef4444',
            background: '#fee2e2',
            icon: 'bi-x-circle'
        }
    ];

    // Donut chart data

    const chartData = stats.slice(1);

    const getPercentage = (count) => {
        return total > 0
            ? (count / total) * 100
            : 0;
    };

    // Generate chart colours dynamically

    let currentPercentage = 0;

    const chartSegments = chartData
        .filter(item => item.count > 0)
        .map(item => {

            const start = currentPercentage;

            currentPercentage += getPercentage(item.count);

            return `${item.color} ${start}% ${currentPercentage}%`;
        });

    if (currentPercentage < 100) {
        chartSegments.push(
            `#e2e8f0 ${currentPercentage}% 100%`
        );
    }

    const chartBackground =
        total > 0 && !loading && !error
            ? `conic-gradient(${chartSegments.join(', ')})`
            : '#e2e8f0';

    // Format interview date

    const formatDate = (date) => {

        if (!date) return 'Not scheduled';

        return new Date(`${date}T00:00:00`)
            .toLocaleDateString('en-IN', {
                day: 'numeric',
                month: 'short',
                year: 'numeric'
            });
    };

    return (
        <>

            {error && (
                <div className="alert alert-danger">
                    {error}
                </div>
            )}

            {/* Statistics Cards */}

            <div className="row g-3 mb-4">

                {stats.map(stat => (

                    <div
                        className="col-6 col-md-4 col-xl-2"
                        key={stat.title}
                    >

                        <div className="card dashboard-card modern-stat-card">

                            <div className="card-body">

                                <div
                                    className="stat-icon"
                                    style={{
                                        backgroundColor: stat.background,
                                        color: stat.color
                                    }}
                                >
                                    <i className={`bi ${stat.icon}`}></i>
                                </div>

                                <h2 className="stat-count">
                                    {loading || error
                                        ? '—'
                                        : stat.count}
                                </h2>

                                <p className="stat-label">
                                    {stat.title}
                                </p>

                            </div>

                        </div>

                    </div>

                ))}

            </div>

            {/* Chart Section */}

            <div className="card analytics-card mb-4">

                <div className="card-body">

                    <h5 className="section-title">
                        <i className="bi bi-pie-chart me-2"></i>
                        Application Distribution
                    </h5>

                    <p className="section-description">
                        Breakdown of your job application status.
                    </p>

                    <div className="row align-items-center g-4">

                        <div className="col-md-5">

                            <div className="donut-wrapper">

                                <div
                                    className="donut-chart"
                                    style={{
                                        background: chartBackground
                                    }}
                                    role="img"
                                    aria-label="Application status distribution"
                                >

                                    <div className="donut-center">

                                        <h2>
                                            {loading || error ? '—' : total}
                                        </h2>

                                        <span>Total Jobs</span>

                                    </div>

                                </div>

                            </div>

                        </div>

                        <div className="col-md-7">

                            {chartData.map(item => (

                                <div
                                    className="chart-legend-item"
                                    key={item.title}
                                >

                                    <div className="legend-info">

                                        <span
                                            className="legend-dot"
                                            style={{
                                                backgroundColor: item.color
                                            }}
                                        ></span>

                                        <span>{item.title}</span>

                                    </div>

                                    <div className="legend-value">

                                        <strong>
                                            {loading || error
                                                ? '—'
                                                : item.count}
                                        </strong>

                                        <span>
                                            {loading || error
                                                ? '—'
                                                : `${Math.round(
                                                    getPercentage(item.count)
                                                )}%`}
                                        </span>

                                    </div>

                                </div>

                            ))}

                        </div>

                    </div>

                </div>

            </div>

            {/* Upcoming Interviews */}

            <div className="card analytics-card mb-4">

                <div className="card-body">

                    <div className="interview-heading">

                        <div>

                            <h5 className="section-title">
                                <i className="bi bi-calendar-event me-2"></i>
                                Upcoming Interviews
                            </h5>

                            <p className="section-description">
                                Stay prepared for your next opportunity.
                            </p>

                        </div>

                        {!loading && !error && (

                            <span className="interview-count">
                                {interviews.length} Scheduled
                            </span>

                        )}

                    </div>

                    {loading ? (

                        <p className="text-muted">
                            Loading interviews...
                        </p>

                    ) : error ? (

                        <p className="text-muted">
                            Interview data unavailable.
                        </p>

                    ) : interviews.length === 0 ? (

                        <div className="empty-interviews">

                            <i className="bi bi-calendar2-check"></i>

                            <h6>No upcoming interviews</h6>

                            <p>
                                Your scheduled interviews will appear here.
                            </p>

                        </div>

                    ) : (

                        interviews.map(interview => (

                            <div
                                className="interview-item"
                                key={interview.id}
                            >

                                <div className="company-icon">
                                    <i className="bi bi-building"></i>
                                </div>

                                <div className="interview-details">

                                    <h6>
                                        {interview.companyName}
                                    </h6>

                                    <p>
                                        {interview.jobRole}
                                    </p>

                                </div>

                                <div className="interview-date">

                                    <i className="bi bi-calendar3 me-2"></i>

                                    {formatDate(interview.interviewDate)}

                                </div>

                            </div>

                        ))

                    )}

                </div>

            </div>

        </>
    );
}

export default Dashboard;