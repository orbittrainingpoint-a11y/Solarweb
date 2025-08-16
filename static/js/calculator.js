// Solar Calculator Functions
class SolarCalculator {
    constructor() {
        this.initializeCalculator();
    }

    initializeCalculator() {
        // Bind event listeners
        document.addEventListener('DOMContentLoaded', () => {
            this.bindEvents();
        });
    }

    bindEvents() {
        const calculateBtn = document.getElementById('calculate-savings');
        const inputs = document.querySelectorAll('.calculator-input');
        
        if (calculateBtn) {
            calculateBtn.addEventListener('click', () => this.calculateSavings());
        }

        // Real-time calculation on input change
        inputs.forEach(input => {
            input.addEventListener('input', () => {
                if (this.validateInputs()) {
                    this.calculateSavings();
                }
            });
        });

        // Quote request
        const quoteBtn = document.getElementById('request-quote');
        if (quoteBtn) {
            quoteBtn.addEventListener('click', () => this.requestQuote());
        }
    }

    validateInputs() {
        const monthlyBill = parseFloat(document.getElementById('monthly-bill')?.value || 0);
        const propertySize = parseFloat(document.getElementById('property-size')?.value || 0);
        
        return monthlyBill > 0 && propertySize > 0;
    }

    async calculateSavings() {
        const monthlyBill = parseFloat(document.getElementById('monthly-bill')?.value || 0);
        const propertySize = parseFloat(document.getElementById('property-size')?.value || 0);

        if (!this.validateInputs()) {
            this.showError('Please enter valid values for monthly bill and property size.');
            return;
        }

        this.showLoading(true);

        try {
            const response = await fetch('/calculate-savings', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    monthly_bill: monthlyBill,
                    property_size: propertySize
                })
            });

            const data = await response.json();

            if (response.ok) {
                this.displayResults(data);
                this.animateCounters();
            } else {
                this.showError(data.error || 'Calculation failed');
            }
        } catch (error) {
            this.showError('Network error. Please try again.');
        } finally {
            this.showLoading(false);
        }
    }

    displayResults(data) {
        const resultsContainer = document.getElementById('calculator-results');
        if (!resultsContainer) return;

        resultsContainer.innerHTML = `
            <div class="row">
                <div class="col-md-6 mb-3">
                    <div class="calculator-result-item">
                        <div class="calculator-result-value" data-target="${data.monthly_savings}">0</div>
                        <div class="calculator-result-label">Monthly Savings (AED)</div>
                    </div>
                </div>
                <div class="col-md-6 mb-3">
                    <div class="calculator-result-item">
                        <div class="calculator-result-value" data-target="${data.annual_savings}">0</div>
                        <div class="calculator-result-label">Annual Savings (AED)</div>
                    </div>
                </div>
                <div class="col-md-6 mb-3">
                    <div class="calculator-result-item">
                        <div class="calculator-result-value" data-target="${data.payback_years}">${data.payback_years}</div>
                        <div class="calculator-result-label">Payback Period (Years)</div>
                    </div>
                </div>
                <div class="col-md-6 mb-3">
                    <div class="calculator-result-item">
                        <div class="calculator-result-value" data-target="${data.co2_savings}">0</div>
                        <div class="calculator-result-label">CO₂ Savings (kg/year)</div>
                    </div>
                </div>
            </div>
            <div class="text-center mt-3">
                <button class="neumorphic-btn neumorphic-btn-primary" id="request-quote">
                    <i class="fas fa-calculator me-2"></i>Request Detailed Quote
                </button>
            </div>
        `;

        // Store results for quote request
        this.lastCalculation = data;

        // Rebind quote button
        const quoteBtn = document.getElementById('request-quote');
        if (quoteBtn) {
            quoteBtn.addEventListener('click', () => this.requestQuote());
        }

        resultsContainer.style.display = 'block';
    }

    animateCounters() {
        const counters = document.querySelectorAll('.calculator-result-value[data-target]');
        
        counters.forEach(counter => {
            const target = parseFloat(counter.getAttribute('data-target'));
            const increment = target / 100;
            let current = 0;

            const updateCounter = () => {
                if (current < target) {
                    current += increment;
                    counter.textContent = Math.ceil(current).toLocaleString();
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target.toLocaleString();
                }
            };

            updateCounter();
        });
    }

    async requestQuote() {
        const monthlyBill = parseFloat(document.getElementById('monthly-bill')?.value || 0);
        const propertySize = parseFloat(document.getElementById('property-size')?.value || 0);

        if (!this.validateInputs()) {
            this.showError('Please calculate savings first.');
            return;
        }

        // Create and show quote modal
        this.showQuoteModal({
            monthly_bill: monthlyBill,
            property_size: propertySize,
            estimated_savings: this.lastCalculation?.annual_savings || 0
        });
    }

    showQuoteModal(data) {
        const modalHtml = `
            <div class="modal fade" id="quoteModal" tabindex="-1">
                <div class="modal-dialog modal-lg">
                    <div class="modal-content neumorphic-card">
                        <div class="modal-header border-0">
                            <h5 class="modal-title">Request Detailed Quote</h5>
                            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                        </div>
                        <div class="modal-body">
                            <form id="quote-form">
                                <div class="row">
                                    <div class="col-md-6 mb-3">
                                        <label class="form-label">Full Name *</label>
                                        <input type="text" class="neumorphic-input" name="name" required>
                                    </div>
                                    <div class="col-md-6 mb-3">
                                        <label class="form-label">Email *</label>
                                        <input type="email" class="neumorphic-input" name="email" required>
                                    </div>
                                    <div class="col-md-6 mb-3">
                                        <label class="form-label">Phone</label>
                                        <input type="tel" class="neumorphic-input" name="phone">
                                    </div>
                                    <div class="col-md-6 mb-3">
                                        <label class="form-label">Service Type</label>
                                        <select class="neumorphic-select" name="service_type">
                                            <option value="residential_solar">Residential Solar</option>
                                            <option value="commercial_solar">Commercial Solar</option>
                                            <option value="electrical_services">Electrical Services</option>
                                        </select>
                                    </div>
                                </div>
                                <input type="hidden" name="property_size" value="${data.property_size}">
                                <input type="hidden" name="monthly_bill" value="${data.monthly_bill}">
                                <input type="hidden" name="estimated_savings" value="${data.estimated_savings}">
                            </form>
                        </div>
                        <div class="modal-footer border-0">
                            <button type="button" class="neumorphic-btn" data-bs-dismiss="modal">Cancel</button>
                            <button type="button" class="neumorphic-btn neumorphic-btn-primary" onclick="calculator.submitQuote()">
                                Submit Quote Request
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;

        // Remove existing modal
        const existingModal = document.getElementById('quoteModal');
        if (existingModal) {
            existingModal.remove();
        }

        // Add modal to body
        document.body.insertAdjacentHTML('beforeend', modalHtml);

        // Show modal
        const modal = new bootstrap.Modal(document.getElementById('quoteModal'));
        modal.show();
    }

    async submitQuote() {
        const form = document.getElementById('quote-form');
        const formData = new FormData(form);

        try {
            const response = await fetch('/request-quote', {
                method: 'POST',
                body: formData
            });

            const data = await response.json();

            if (data.success) {
                this.showSuccess('Quote request submitted successfully! We will contact you soon.');
                bootstrap.Modal.getInstance(document.getElementById('quoteModal')).hide();
            } else {
                this.showError(data.error || 'Failed to submit quote request');
            }
        } catch (error) {
            this.showError('Network error. Please try again.');
        }
    }

    showLoading(show) {
        const calculateBtn = document.getElementById('calculate-savings');
        if (calculateBtn) {
            if (show) {
                calculateBtn.classList.add('loading');
                calculateBtn.disabled = true;
            } else {
                calculateBtn.classList.remove('loading');
                calculateBtn.disabled = false;
            }
        }
    }

    showError(message) {
        this.showAlert(message, 'error');
    }

    showSuccess(message) {
        this.showAlert(message, 'success');
    }

    showAlert(message, type) {
        const alertHtml = `
            <div class="alert alert-neumorphic alert-${type} alert-dismissible fade show" role="alert">
                <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-triangle'} me-2"></i>
                ${message}
                <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
            </div>
        `;

        const container = document.querySelector('.calculator-widget') || document.querySelector('.container');
        if (container) {
            container.insertAdjacentHTML('afterbegin', alertHtml);
            
            // Auto remove after 5 seconds
            setTimeout(() => {
                const alert = container.querySelector('.alert');
                if (alert) {
                    alert.remove();
                }
            }, 5000);
        }
    }
}

// Property Size Estimator
class PropertyEstimator {
    constructor() {
        this.initializeEstimator();
    }

    initializeEstimator() {
        document.addEventListener('DOMContentLoaded', () => {
            this.bindEvents();
        });
    }

    bindEvents() {
        const estimatorBtn = document.getElementById('estimate-property-size');
        if (estimatorBtn) {
            estimatorBtn.addEventListener('click', () => this.showEstimator());
        }
    }

    showEstimator() {
        const estimatorHtml = `
            <div class="modal fade" id="estimatorModal" tabindex="-1">
                <div class="modal-dialog">
                    <div class="modal-content neumorphic-card">
                        <div class="modal-header border-0">
                            <h5 class="modal-title">Property Size Estimator</h5>
                            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                        </div>
                        <div class="modal-body">
                            <div class="mb-3">
                                <label class="form-label">Property Type</label>
                                <select class="neumorphic-select" id="property-type">
                                    <option value="apartment">Apartment</option>
                                    <option value="villa">Villa</option>
                                    <option value="commercial">Commercial Building</option>
                                    <option value="warehouse">Warehouse</option>
                                </select>
                            </div>
                            <div class="mb-3">
                                <label class="form-label">Number of Rooms/Units</label>
                                <input type="number" class="neumorphic-input" id="property-rooms" min="1" max="50">
                            </div>
                            <div class="mb-3">
                                <label class="form-label">Building Floors</label>
                                <input type="number" class="neumorphic-input" id="property-floors" min="1" max="50">
                            </div>
                            <div class="text-center">
                                <button class="neumorphic-btn neumorphic-btn-primary" onclick="propertyEstimator.calculateSize()">
                                    Calculate Size
                                </button>
                            </div>
                            <div id="size-result" class="mt-3" style="display: none;">
                                <div class="calculator-result-item">
                                    <div class="calculator-result-value" id="estimated-size">0</div>
                                    <div class="calculator-result-label">Estimated Size (sqm)</div>
                                </div>
                                <button class="neumorphic-btn neumorphic-btn-secondary mt-2" onclick="propertyEstimator.useEstimate()">
                                    Use This Estimate
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        // Remove existing modal
        const existingModal = document.getElementById('estimatorModal');
        if (existingModal) {
            existingModal.remove();
        }

        // Add modal to body
        document.body.insertAdjacentHTML('beforeend', estimatorHtml);

        // Show modal
        const modal = new bootstrap.Modal(document.getElementById('estimatorModal'));
        modal.show();
    }

    calculateSize() {
        const propertyType = document.getElementById('property-type').value;
        const rooms = parseInt(document.getElementById('property-rooms').value) || 1;
        const floors = parseInt(document.getElementById('property-floors').value) || 1;

        let sizePerRoom = 0;

        switch (propertyType) {
            case 'apartment':
                sizePerRoom = 75; // Average apartment room size
                break;
            case 'villa':
                sizePerRoom = 120; // Average villa room size
                break;
            case 'commercial':
                sizePerRoom = 200; // Average commercial space per unit
                break;
            case 'warehouse':
                sizePerRoom = 500; // Average warehouse space per unit
                break;
        }

        const estimatedSize = sizePerRoom * rooms * floors;

        document.getElementById('estimated-size').textContent = estimatedSize.toLocaleString();
        document.getElementById('size-result').style.display = 'block';

        this.lastEstimate = estimatedSize;
    }

    useEstimate() {
        const propertySizeInput = document.getElementById('property-size');
        if (propertySizeInput && this.lastEstimate) {
            propertySizeInput.value = this.lastEstimate;
            
            // Trigger calculation if calculator is available
            if (window.calculator) {
                calculator.calculateSavings();
            }
        }

        // Close modal
        bootstrap.Modal.getInstance(document.getElementById('estimatorModal')).hide();
    }
}

// Initialize calculators
const calculator = new SolarCalculator();
const propertyEstimator = new PropertyEstimator();
