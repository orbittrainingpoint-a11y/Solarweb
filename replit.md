# Solar Solutions Dubai - Premium Solar & Electrical Installation Platform

## Overview

Solar Solutions Dubai is a comprehensive web platform for a leading solar and electrical installation company serving the MENA region. The application provides a full-featured business website with service management, contact handling, training programs, product catalog, and customer interaction capabilities. Built with Flask and modern web technologies, it combines a content management approach using JSON data files with database-driven functionality for dynamic content and customer interactions.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Backend Framework
- **Flask Application**: Uses Flask as the primary web framework with SQLAlchemy ORM for database operations
- **Database Strategy**: SQLAlchemy with DeclarativeBase for data modeling, configured to support both SQLite (development) and PostgreSQL (production) through environment variables
- **Content Management**: Hybrid approach using JSON files in `/data/` directory for static content (services, products, training programs) combined with database storage for dynamic user-generated content

### Data Models
- **Contact Management**: Stores customer inquiries with inquiry type categorization, contact preferences, and project details
- **Quote System**: Handles service quote requests with property size, energy bill information, and savings calculations
- **Newsletter Subscription**: Manages email subscriptions with unique constraint enforcement

### Frontend Architecture
- **Template Engine**: Jinja2 templating with a base template inheritance structure
- **CSS Framework**: Bootstrap 5 with custom neumorphic design system for modern, tactile UI elements
- **Interactive Components**: Custom JavaScript for multi-step forms, solar calculators, animations, and dynamic content filtering
- **Responsive Design**: Mobile-first approach with progressive enhancement

### Form Handling & Validation
- **WTForms Integration**: FlaskForm classes with comprehensive validation including email validation, optional fields, and select field constraints
- **Multi-step Forms**: JavaScript-driven form progression with step indicators and validation checkpoints
- **File Upload Support**: Structured for handling project documents and media uploads

### Content Structure
- **Service Categories**: Hierarchical organization (residential, commercial, industrial) with detailed specifications, pricing ranges, and ROI calculations
- **Product Catalog**: Comprehensive solar equipment database with specifications, pricing, inventory status, and manufacturer information
- **Training Programs**: Structured curriculum data with certification tracks, CPD credits, and learning objectives

### Security & Configuration
- **Environment-based Configuration**: Sensitive data managed through environment variables including session secrets and database URLs
- **Proxy Support**: ProxyFix middleware configuration for proper request handling behind reverse proxies
- **Session Management**: Flask session handling with configurable secret keys

## External Dependencies

### Core Framework Dependencies
- **Flask**: Primary web framework with SQLAlchemy extension for ORM capabilities
- **WTForms**: Form handling and validation with Flask-WTF integration for CSRF protection

### Frontend Libraries
- **Bootstrap 5**: CSS framework for responsive design and component styling
- **Font Awesome 6**: Icon library for UI enhancement
- **AOS (Animate On Scroll)**: Animation library for scroll-triggered animations

### Database Support
- **SQLAlchemy**: ORM with support for multiple database backends
- **Database Flexibility**: Configured to support SQLite for development and PostgreSQL for production environments

### Development & Deployment
- **Werkzeug**: WSGI utilities including ProxyFix for production deployment behind reverse proxies
- **Environment Variables**: DATABASE_URL and SESSION_SECRET for configuration management

### Potential Integrations
- **Email Services**: Structure in place for integration with email providers for contact form handling and newsletter management
- **Payment Processing**: Framework ready for e-commerce integration for product sales and service bookings
- **Analytics**: Prepared for integration with tracking and analytics services
- **CRM Systems**: Database schema designed to support integration with customer relationship management platforms