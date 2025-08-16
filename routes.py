from flask import render_template, request, jsonify, redirect, url_for, flash
from app import app, db
from models import Contact, Quote, Newsletter
from forms import ContactForm, QuoteForm
import json
import os

# Helper function to load JSON data
def load_json_data(filename):
    try:
        with open(os.path.join('data', filename), 'r') as f:
            return json.load(f)
    except FileNotFoundError:
        return {}

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/services')
def services():
    services_data = load_json_data('services.json')
    return render_template('services.html', services=services_data)

@app.route('/training')
def training():
    training_data = load_json_data('training.json')
    return render_template('training.html', training=training_data)

@app.route('/about')
def about():
    return render_template('about.html')

@app.route('/contact', methods=['GET', 'POST'])
def contact():
    form = ContactForm()
    if form.validate_on_submit():
        contact = Contact(
            name=form.name.data,
            email=form.email.data,
            phone=form.phone.data,
            inquiry_type=form.inquiry_type.data,
            message=form.message.data,
            project_details=form.project_details.data,
            preferred_contact=form.preferred_contact.data
        )
        db.session.add(contact)
        db.session.commit()
        flash('Thank you for your inquiry! We will contact you soon.', 'success')
        return redirect(url_for('contact'))
    return render_template('contact.html', form=form)

@app.route('/store')
def store():
    products_data = load_json_data('products.json')
    return render_template('store.html', products=products_data)

@app.route('/calculate-savings', methods=['POST'])
def calculate_savings():
    try:
        data = request.get_json()
        monthly_bill = float(data.get('monthly_bill', 0))
        property_size = float(data.get('property_size', 0))
        
        # Solar calculation algorithm
        # Average Dubai solar irradiance: 5.5 kWh/m²/day
        # Solar panel efficiency: 20%
        # System efficiency: 85%
        
        daily_energy_production = property_size * 5.5 * 0.20 * 0.85
        monthly_energy_production = daily_energy_production * 30
        
        # Average electricity rate in Dubai: 0.38 AED/kWh
        electricity_rate = 0.38
        monthly_savings = monthly_energy_production * electricity_rate
        
        # Calculate payback period (assuming $1.5/W installation cost)
        system_cost = property_size * 1.5 * 1000  # Convert to AED (rough conversion)
        payback_years = system_cost / (monthly_savings * 12) if monthly_savings > 0 else 0
        
        # CO2 savings (0.4 kg CO2 per kWh)
        annual_co2_savings = monthly_energy_production * 12 * 0.4
        
        return jsonify({
            'monthly_savings': round(monthly_savings, 2),
            'annual_savings': round(monthly_savings * 12, 2),
            'payback_years': round(payback_years, 1),
            'co2_savings': round(annual_co2_savings, 2),
            'system_size': round(property_size, 2)
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 400

@app.route('/request-quote', methods=['POST'])
def request_quote():
    try:
        form = QuoteForm()
        if form.validate_on_submit():
            quote = Quote(
                name=form.name.data,
                email=form.email.data,
                phone=form.phone.data,
                service_type=form.service_type.data,
                property_size=form.property_size.data,
                monthly_bill=form.monthly_bill.data,
                estimated_savings=form.estimated_savings.data
            )
            db.session.add(quote)
            db.session.commit()
            return jsonify({'success': True, 'message': 'Quote request submitted successfully!'})
        else:
            return jsonify({'success': False, 'errors': form.errors}), 400
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 400

@app.route('/subscribe', methods=['POST'])
def subscribe():
    try:
        email = request.form.get('email')
        if email:
            newsletter = Newsletter(email=email)
            db.session.add(newsletter)
            db.session.commit()
            return jsonify({'success': True, 'message': 'Successfully subscribed to newsletter!'})
        else:
            return jsonify({'success': False, 'error': 'Email is required'}), 400
    except Exception as e:
        return jsonify({'success': False, 'error': 'Email already subscribed or invalid'}), 400
