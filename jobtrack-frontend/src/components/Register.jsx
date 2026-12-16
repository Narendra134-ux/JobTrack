import { useState } from 'react';
import AuthService from '../services/AuthService';

function Register({ onLogin }) {

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {

        e.preventDefault();
        setError('');
        setSuccess('');
        setLoading(true);

        try {

            await AuthService.register({
                name,
                email,
                password
            });

            setSuccess(
                'Registration successful. Please login.'
            );

            setName('');
            setEmail('');
            setPassword('');

        } catch (err) {

            setError(
                err.response?.data?.message ||
                'Registration failed. Please try again.'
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
                        Take control of your job search.
                    </h1>

                    <p>
                        Build your career with a smarter way
                        to organize and track job applications.
                    </p>

                    <div className="auth-feature">
                        <i className="bi bi-folder2-open"></i>
                        <span>All applications in one place</span>
                    </div>

                    <div className="auth-feature">
                        <i className="bi bi-calendar-check"></i>
                        <span>Organize your interview schedule</span>
                    </div>

                    <div className="auth-feature">
                        <i className="bi bi-graph-up-arrow"></i>
                        <span>Track your career progress</span>
                    </div>

                </div>

                <div className="auth-brand-footer">
                    Your personal career workspace.
                </div>

            </div>

            {/* Registration Section */}

            <div className="auth-form-panel">

                <div className="auth-form-container">

                    <div className="auth-mobile-brand">
                        <i className="bi bi-briefcase-fill me-2"></i>
                        JobTrack
                    </div>

                    <span className="auth-eyebrow">
                        JOIN JOBTRACK
                    </span>

                    <h1>Create your account</h1>

                    <p className="auth-subtitle">
                        Start organizing your career journey today.
                    </p>

                    {error && (

                        <div className="alert alert-danger" role="alert">
                            <i className="bi bi-exclamation-circle me-2"></i>
                            {error}
                        </div>

                    )}

                    {success && (

                        <div className="alert alert-success" role="status">
                            <i className="bi bi-check-circle me-2"></i>
                            {success}
                        </div>

                    )}

                    <form onSubmit={handleSubmit}>

                        <div className="mb-3">

                            <label
                                className="form-label"
                                htmlFor="register-name"
                            >
                                Full Name
                            </label>

                            <div className="auth-input">

                                <i className="bi bi-person"></i>

                                <input
                                    id="register-name"
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter your full name"
                                    value={name}
                                    onChange={(e) =>
                                        setName(e.target.value)}
                                    autoComplete="name"
                                    required
                                />

                            </div>

                        </div>

                        <div className="mb-3">

                            <label
                                className="form-label"
                                htmlFor="register-email"
                            >
                                Email address
                            </label>

                            <div className="auth-input">

                                <i className="bi bi-envelope"></i>

                                <input
                                    id="register-email"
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
                                htmlFor="register-password"
                            >
                                Password
                            </label>

                            <div className="auth-input">

                                <i className="bi bi-lock"></i>

                                <input
                                    id="register-password"
                                    type={showPassword ? 'text' : 'password'}
                                    className="form-control password-input"
                                    placeholder="Create a password"
                                    value={password}
                                    onChange={(e) =>
                                        setPassword(e.target.value)}
                                    autoComplete="new-password"
                                    minLength={6}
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

                            <small className="password-hint">
                                Use a strong, unique password.
                                Minimum 6 characters.
                            </small>

                        </div>

                        <button
                            type="submit"
                            className="btn auth-submit w-100"
                            disabled={loading}
                        >
                            {loading
                                ? 'Creating account...'
                                : 'Create Account'}

                            {!loading && (
                                <i className="bi bi-arrow-right ms-2"></i>
                            )}
                        </button>

                    </form>

                    <p className="auth-switch">

                        Already have an account?

                        <button
                            type="button"
                            className="auth-link"
                            onClick={onLogin}
                            disabled={loading}
                        >
                            Sign In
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

export default Register;