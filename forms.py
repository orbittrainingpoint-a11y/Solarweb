from flask_wtf import FlaskForm
from wtforms import StringField, TextAreaField, SelectField, FloatField, EmailField
from wtforms.validators import DataRequired, Email, Optional

class ContactForm(FlaskForm):
    name = StringField('Name', validators=[DataRequired()])
    email = EmailField('Email', validators=[DataRequired(), Email()])
    phone = StringField('Phone', validators=[Optional()])
    inquiry_type = SelectField('Inquiry Type', choices=[
        ('solar_installation', 'Solar Installation'),
        ('electrical_services', 'Electrical Services'),
        ('corporate_training', 'Corporate Training'),
        ('solar_products', 'Solar Products'),
        ('maintenance', 'Maintenance'),
        ('other', 'Other')
    ], validators=[DataRequired()])
    message = TextAreaField('Message', validators=[Optional()])
    project_details = TextAreaField('Project Details', validators=[Optional()])
    preferred_contact = SelectField('Preferred Contact Method', choices=[
        ('email', 'Email'),
        ('phone', 'Phone'),
        ('whatsapp', 'WhatsApp')
    ], validators=[DataRequired()])

class QuoteForm(FlaskForm):
    name = StringField('Name', validators=[DataRequired()])
    email = EmailField('Email', validators=[DataRequired(), Email()])
    phone = StringField('Phone', validators=[Optional()])
    service_type = StringField('Service Type', validators=[DataRequired()])
    property_size = FloatField('Property Size (sqm)', validators=[Optional()])
    monthly_bill = FloatField('Monthly Electricity Bill (AED)', validators=[Optional()])
    estimated_savings = FloatField('Estimated Savings', validators=[Optional()])
