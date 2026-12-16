import { useState, useEffect } from 'react';

import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import ApplicationForm from './components/ApplicationForm';
import ApplicationList from './components/ApplicationList';

import Login from './components/Login';
import Register from './components/Register';

import ApplicationService from './services/ApplicationService';
import AuthService from './services/AuthService';

import './App.css';

function App() {

    const [isLoggedIn, setIsLoggedIn] = useState(
        AuthService.isLoggedIn()
    );

    const [showRegister, setShowRegister] = useState(false);

    const handleLogin = () => {
        setIsLoggedIn(true);
        setShowRegister(false);
    };

    const handleLogout = () => {
        AuthService.logout();
        setIsLoggedIn(false);
        setShowRegister(false);
    };

    if (!isLoggedIn) {

        return showRegister ? (

            <Register
                onLogin={() => setShowRegister(false)}
            />

        ) : (

            <Login
                onLogin={handleLogin}
                onRegister={() => setShowRegister(true)}
            />

        );
    }

    return <JobTrack onLogout={handleLogout} />;
}

function JobTrack({ onLogout }) {

    const [activePage, setActivePage] = useState('dashboard');

    const [applications, setApplications] = useState([]);
    const [editingApplication, setEditingApplication] = useState(null);

    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);

    // Handle API errors

    const handleError = (err, defaultMessage) => {

        if (err.response?.status === 401) {
            onLogout();
            return;
        }

        setError(
            err.response?.data?.message || defaultMessage
        );
    };

    // Fetch applications

    const loadApplications = async () => {

        try {

            const response =
                await ApplicationService.getAllApplications();

            setApplications(response.data);

        } catch (err) {

            handleError(
                err,
                'Unable to load applications. Check the backend.'
            );

        } finally {

            setLoading(false);
        }
    };

    useEffect(() => {
        loadApplications();
    }, []);

    // Navigation

    const handleNavigate = (page) => {

        setActivePage(page);
        setEditingApplication(null);
        setMessage('');
        setError('');

        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    // Add or update application

    const handleSave = async (application) => {

        setError('');
        setMessage('');

        try {

            if (!application.companyName || !application.jobRole) {

                setError(
                    'Company name and job role are required.'
                );

                return false;
            }

            if (editingApplication) {

                await ApplicationService.updateApplication(
                    editingApplication.id,
                    application
                );

                setMessage(
                    'Application updated successfully!'
                );

            } else {

                await ApplicationService.addApplication(application);

                setMessage(
                    'Application added successfully!'
                );
            }

            setEditingApplication(null);

            await loadApplications();

            setActivePage('applications');

            return true;

        } catch (err) {

            handleError(err, 'Failed to save application.');

            return false;
        }
    };

    // Edit application

    const handleEdit = (application) => {

        setEditingApplication(application);
        setActivePage('add');

        setMessage('');
        setError('');

        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    // Delete application

    const handleDelete = async (id) => {

        const confirmed = window.confirm(
            'Are you sure you want to delete this application?'
        );

        if (!confirmed) {
            return;
        }

        setError('');
        setMessage('');

        try {

            await ApplicationService.deleteApplication(id);

            if (editingApplication?.id === id) {
                setEditingApplication(null);
            }

            setMessage(
                'Application deleted successfully!'
            );

            await loadApplications();

        } catch (err) {

            handleError(
                err,
                'Failed to delete application.'
            );
        }
    };

    // Page headings

    const pageTitles = {
        dashboard: 'Dashboard',
        applications: 'My Applications',
        add: editingApplication
            ? 'Edit Application'
            : 'Add Application'
    };

    const pageDescriptions = {
        dashboard: 'Track your progress and manage your career journey.',
        applications: 'View, search and manage your job applications.',
        add: 'Keep your job application details up to date.'
    };

    return (

        <div className="app-layout">

            <Navbar
                activePage={activePage}
                onNavigate={handleNavigate}
                onLogout={onLogout}
            />

            <div className="main-content">

                <header className="top-header">

                    <div>
                        <span className="header-label">
                            WORKSPACE
                        </span>

                        <h2>{pageTitles[activePage]}</h2>
                    </div>

                    <div className="user-avatar">
                        <i className="bi bi-person-fill"></i>
                    </div>

                </header>

                <main className="page-content">

                    <div className="page-heading">

                        <div>

                            <h2>{pageTitles[activePage]}</h2>

                            <p>
                                {pageDescriptions[activePage]}
                            </p>

                        </div>

                        {activePage !== 'add' && (

                            <button
                                className="btn btn-primary"
                                onClick={() => handleNavigate('add')}
                            >
                                <i className="bi bi-plus-lg me-2"></i>
                                Add Application
                            </button>

                        )}

                    </div>

                    {message && (

                        <div className="alert alert-success">
                            <i className="bi bi-check-circle me-2"></i>
                            {message}
                        </div>

                    )}

                    {error && (

                        <div className="alert alert-danger">
                            <i className="bi bi-exclamation-circle me-2"></i>
                            {error}
                        </div>

                    )}

                    {/* Dashboard Page */}

                    {activePage === 'dashboard' && (

                        <Dashboard
                            applications={applications}
                        />

                    )}

                    {/* Add and Edit Page */}

                    {activePage === 'add' && (

                        <ApplicationForm
                            onSave={handleSave}
                            editingApplication={editingApplication}
                            onCancel={() =>
                                handleNavigate('applications')
                            }
                        />

                    )}

                    {/* Applications Page */}

                    {activePage === 'applications' && (

                        loading ? (

                            <div className="text-center py-5">

                                <div
                                    className="spinner-border text-primary"
                                    role="status"
                                >
                                    <span className="visually-hidden">
                                        Loading...
                                    </span>
                                </div>

                                <p className="mt-3">
                                    Loading applications...
                                </p>

                            </div>

                        ) : (

                            <ApplicationList
                                applications={applications}
                                onEdit={handleEdit}
                                onDelete={handleDelete}
                            />

                        )

                    )}

                </main>

                <footer className="text-center">

                    <p className="mb-1">
                        JobTrack | Java Full Stack Project
                    </p>

                    <small>
                        Built with React, Spring Boot and MySQL
                    </small>

                </footer>

            </div>

        </div>
    );
}

export default App;