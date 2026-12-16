import { useState } from 'react';
import AuthService from '../services/AuthService';

function Login({ onLogin, onRegister }) {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {

        e.preventDefault();
        setError('');
        setLoading(true);

        try {

            await AuthService.login(email, password);
            onLogin();

        } catch (err) {

            setError(
                err.response?.data?.message ||
                'Login failed. Please check your credentials.'
            );

        } finally {

            setLoading(false);
        }
    };

    return (

        <div className="auth-layout">

            {/* Branding Section */}

            <div className="auth-brand-panel">

                <div className="auth-brand">

                    <div className="auth-logo">
                        <i className="bi bi-briefcase-fill"></i>
                    </div>

                    <h2>JobTrack</h2>

                </div>

                <div className="auth-brand-content">

                    <h1>
                        Your career journey starts here.
                    </h1>

                    <p>
                        Organize your applications, track interviews
                        and manage your next career opportunity.
                    </p>

                    <div className="auth-feature">
                        <i className="bi bi-briefcase"></i>
                        <span>Manage job applications</span>
                    </div>

                    <div className="auth-feature">
                        <i className="bi bi-calendar-event"></i>
                        <span>Track upcoming interviews</span>
                    </div>

                    <div className="auth-feature">
                        <i className="bi bi-pie-chart"></i>
                        <span>Monitor your progress</span>
                    </div>

                </div>

                <div className="auth-brand-footer">
                    Your personal career workspace.
                </div>

            </div>

            {/* Login Section */}

            <div className="auth-form-panel">

                <div className="auth-form-container">

                    <div className="auth-mobile-brand">
                        <i className="bi bi-briefcase-fill me-2"></i>
                        JobTrack
                    </div>

                    <span className="auth-eyebrow">
                        GET STARTED
                    </span>

                    <h1>Welcome back</h1>

                    <p className="auth-subtitle">
                        Sign in to your JobTrack account.
                    </p>

                    {error && (

                        <div className="alert alert-danger" role="alert">
                            <i className="bi bi-exclamation-circle me-2"></i>
                            {error}
                        </div>

                    )}

                    <form onSubmit={handleSubmit}>

                        <div className="mb-4">

                            <label
                                className="form-label"
                                htmlFor="login-email"
                            >
                                Email address
                            </label>

                            <div className="auth-input">

                                <i className="bi bi-envelope"></i>

                                <input
                                    id="login-email"
                                    type="email"
                                    className="form-control"
                                    placeholder="Enter your email"
                                    value={email}
                                    onChange={(e) =>
                                        setEmail(e.target.value)}
                                    autoComplete="email"
                                    required
                                />

                            </div>

                        </div>

                        <div className="mb-4">

                            <label
                                className="form-label"
                                htmlFor="login-password"
                            >
                                Password
                            </label>

                            <div className="auth-input">

                                <i className="bi bi-lock"></i>

                                <input
                                    id="login-password"
                                    type={showPassword ? 'text' : 'password'}
                                    className="form-control password-input"
                                    placeholder="Enter your password"
                                    value={password}
                                    onChange={(e) =>
                                        setPassword(e.target.value)}
                                    autoComplete="current-password"
                                    required
                                />

                                <button
                                    type="button"
                                    className="password-toggle"
                                    aria-label={
                                        showPassword
                                            ? 'Hide password'
                                            : 'Show password'
                                    }
                                    onClick={() =>
                                        setShowPassword(!showPassword)}
                                >
                                    <i className={`bi ${
                                        showPassword
                                            ? 'bi-eye-slash'
                                            : 'bi-eye'
                                    }`}></i>
                                </button>

                            </div>

                        </div>

                        <button
                            type="submit"
                            className="btn auth-submit w-100"
                            disabled={loading}
                        >
                            {loading ? 'Signing in...' : 'Sign In'}
                            {!loading && (
                                <i className="bi bi-arrow-right ms-2"></i>
                            )}
                        </button>

                    </form>

                    <p className="auth-switch">

                        Don't have an account?

                        <button
                            type="button"
                            className="auth-link"
                            onClick={onRegister}
                            disabled={loading}
                        >
                            Create account
                        </button>

                    </p>

                    <div className="auth-form-footer">
                        JobTrack — Career Management Platform
                    </div>

                </div>

            </div>

        </div>
    );
}

export default Login;