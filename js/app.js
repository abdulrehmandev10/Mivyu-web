// Current step tracker
let currentStep = 1;
const totalSteps = 4;

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Show splash screen for 2 seconds, then show onboarding
    setTimeout(() => {
        const splashScreen = document.getElementById('splash-screen');
        const onboardingContainer = document.getElementById('onboarding-container');
        
        splashScreen.classList.add('hidden');
        onboardingContainer.classList.remove('hidden');
        
        updateProgress();
    }, 2500);
});

// Move to next step
function nextStep() {
    if (currentStep < totalSteps) {
        // Hide current step
        const currentStepElement = document.querySelector(`.step[data-step="${currentStep}"]`);
        currentStepElement.classList.remove('active');
        
        // Show next step
        currentStep++;
        const nextStepElement = document.querySelector(`.step[data-step="${currentStep}"]`);
        nextStepElement.classList.add('active');
        
        updateProgress();
    }
}

// Move to previous step
function previousStep() {
    if (currentStep > 1) {
        // Hide current step
        const currentStepElement = document.querySelector(`.step[data-step="${currentStep}"]`);
        currentStepElement.classList.remove('active');
        
        // Show previous step
        currentStep--;
        const previousStepElement = document.querySelector(`.step[data-step="${currentStep}"]`);
        previousStepElement.classList.add('active');
        
        updateProgress();
    }
}

// Update progress bar
function updateProgress() {
    const progressFill = document.getElementById('progress-fill');
    const progress = (currentStep / totalSteps) * 100;
    progressFill.style.width = `${progress}%`;
}

// Complete onboarding
function completeOnboarding() {
    const onboardingContainer = document.getElementById('onboarding-container');
    const mainApp = document.getElementById('main-app');
    
    onboardingContainer.classList.add('hidden');
    mainApp.classList.remove('hidden');
    
    // Store onboarding completion in localStorage
    localStorage.setItem('myvyu_onboarding_completed', 'true');
}

// Skip onboarding
function skipOnboarding() {
    if (confirm('Are you sure you want to skip the onboarding?')) {
        completeOnboarding();
    }
}

// Check if onboarding was already completed
function checkOnboardingStatus() {
    const completed = localStorage.getItem('myvyu_onboarding_completed');
    if (completed === 'true') {
        const splashScreen = document.getElementById('splash-screen');
        const onboardingContainer = document.getElementById('onboarding-container');
        const mainApp = document.getElementById('main-app');
        
        splashScreen.classList.add('hidden');
        onboardingContainer.classList.add('hidden');
        mainApp.classList.remove('hidden');
    }
}

// Run check on page load
checkOnboardingStatus();

// Keyboard navigation
document.addEventListener('keydown', function(e) {
    if (document.getElementById('onboarding-container').classList.contains('hidden')) {
        return;
    }
    
    if (e.key === 'ArrowRight' || e.key === 'Enter') {
        if (currentStep < totalSteps) {
            nextStep();
        } else {
            completeOnboarding();
        }
    } else if (e.key === 'ArrowLeft') {
        previousStep();
    } else if (e.key === 'Escape') {
        skipOnboarding();
    }
});

