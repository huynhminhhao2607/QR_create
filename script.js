// DOM Elements
const textInput = document.getElementById('text-input');
const qrSizeSelect = document.getElementById('qr-size');
const errorCorrectionSelect = document.getElementById('qr-error-correction');
const filenameInput = document.getElementById('filename-input');
const generateBtn = document.getElementById('generate-btn');
const qrContainer = document.getElementById('qr-container');
const downloadSection = document.getElementById('download-section');
const downloadBtn = document.getElementById('download-btn');
const currentSizeSpan = document.getElementById('current-size');
const currentErrorSpan = document.getElementById('current-error');
const currentFilenameSpan = document.getElementById('current-filename');

// QR Code configuration
let currentQRCode = null;

// Event Listeners
generateBtn.addEventListener('click', generateQRCode);
downloadBtn.addEventListener('click', downloadQRCode);

// Generate QR Code function
async function generateQRCode() {
    const text = textInput.value.trim();
    
    if (!text) {
        showNotification('Vui lòng nhập text để tạo mã QR!', 'error');
        return;
    }

    // Check if QRCode library is loaded
    if (typeof QRCode === 'undefined') {
        showNotification('Thư viện QRCode chưa được tải. Vui lòng kiểm tra kết nối internet và tải lại trang!', 'error');
        return;
    }

    // Show loading state
    generateBtn.disabled = true;
    generateBtn.textContent = 'Đang tạo...';
    qrContainer.classList.add('loading');
    
    try {
        // Clear previous QR code
        qrContainer.innerHTML = '';
        
        // Get configuration
        const size = parseInt(qrSizeSelect.value);
        const errorCorrection = errorCorrectionSelect.value;
        
        console.log('Generating QR code with:', { text, size, errorCorrection });
        
        // Generate QR Code
        const qrCode = new QRCode(qrContainer, {
            text: text,
            width: parseInt(size), // Use the pixel size directly
            height: parseInt(size),
            colorDark: '#000000',
            colorLight: '#FFFFFF',
            correctLevel: QRCode.CorrectLevel[errorCorrection]
        });
        
        console.log('QR code generated successfully:', qrCode);
        
        // Get the canvas element that was created
        const canvas = qrContainer.querySelector('canvas');
        
        // Store current QR code data
        currentQRCode = {
            text: text,
            size: size,
            errorCorrection: errorCorrection,
            filename: filenameInput.value.trim() || 'qr-code',
            canvas: canvas,
            qrCode: qrCode
        };
        
        // Update info display
        updateQRInfo(size, errorCorrection);
        
        // Show download section
        downloadSection.style.display = 'block';
        
        // Success notification
        showNotification('Mã QR đã được tạo thành công!', 'success');
        
    } catch (error) {
        console.error('Error generating QR code:', error);
        showNotification(`Có lỗi xảy ra khi tạo mã QR: ${error.message}`, 'error');
        
        // Reset to placeholder
        qrContainer.innerHTML = `
            <div class="placeholder">
                <div class="placeholder-icon">❌</div>
                <p>Lỗi tạo mã QR</p>
                <p style="font-size: 0.8rem; color: #666;">${error.message}</p>
            </div>
        `;
    } finally {
        // Reset button state
        generateBtn.disabled = false;
        generateBtn.textContent = 'Tạo Mã QR';
        qrContainer.classList.remove('loading');
    }
}

// Download QR Code function
function downloadQRCode() {
    if (!currentQRCode || !currentQRCode.canvas) {
        showNotification('Không có mã QR để tải xuống!', 'error');
        return;
    }
    
    try {
        const canvas = currentQRCode.canvas;
        const link = document.createElement('a');
        
        // Get custom filename or use default
        let filename = filenameInput.value.trim();
        if (!filename) {
            filename = 'qr-code';
        }
        
        // Clean filename (remove invalid characters)
        filename = filename.replace(/[<>:"/\\|?*]/g, '_');
        
        // Add size info and extension
        link.download = `${filename}-${currentQRCode.size}px.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
        
        showNotification(`Mã QR đã được tải xuống thành công với tên: ${filename}-${currentQRCode.size}px.png`, 'success');
    } catch (error) {
        console.error('Error downloading QR code:', error);
        showNotification('Có lỗi xảy ra khi tải xuống mã QR!', 'error');
    }
}

// Update QR Code information display
function updateQRInfo(size, errorCorrection) {
    const sizeText = `${size} x ${size} pixel`;
    const errorText = getErrorCorrectionText(errorCorrection);
    const filename = filenameInput.value.trim() || 'qr-code';
    
    currentSizeSpan.textContent = sizeText;
    currentErrorSpan.textContent = errorText;
    currentFilenameSpan.textContent = `${filename}-${size}px.png`;
}

// Get error correction level text
function getErrorCorrectionText(level) {
    const levels = {
        'L': 'L - Thấp (7%)',
        'M': 'M - Trung bình (15%)',
        'Q': 'Q - Cao (25%)',
        'H': 'H - Rất cao (30%)'
    };
    return levels[level] || level;
}

// Show notification function
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'error' ? '#dc3545' : type === 'success' ? '#28a745' : '#17a2b8'};
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 1000;
        max-width: 400px;
        animation: slideIn 0.3s ease-out;
    `;
    
    // Add close button functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.remove();
    });
    
    // Add to body
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 5000);
}

// Add notification styles to head
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    .notification-content {
        display: flex;
        align-items: center;
        justify-content: space-between;
    }
    
    .notification-close {
        background: none;
        border: none;
        color: white;
        font-size: 1.5rem;
        cursor: pointer;
        margin-left: 15px;
        opacity: 0.8;
        transition: opacity 0.2s;
    }
    
    .notification-close:hover {
        opacity: 1;
    }
    
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(notificationStyles);

// Real-time preview (optional - generates QR code as user types)
let previewTimeout;
textInput.addEventListener('input', () => {
    clearTimeout(previewTimeout);
    previewTimeout = setTimeout(() => {
        const text = textInput.value.trim();
        if (text.length > 0 && text.length <= 100) { // Only preview for reasonable length
            // You can add real-time preview here if desired
        }
    }, 1000);
});

// Auto-suggest filename based on text input
textInput.addEventListener('input', () => {
    const text = textInput.value.trim();
    if (text && text.length > 0) {
        // Create a filename suggestion
        let suggestion = text.toLowerCase()
            .replace(/[^a-z0-9\s]/g, '') // Remove special characters
            .replace(/\s+/g, '-') // Replace spaces with hyphens
            .substring(0, 20); // Limit length
        
        if (suggestion) {
            filenameInput.value = suggestion;
        }
    }
});

// Validate filename input
filenameInput.addEventListener('input', () => {
    const filename = filenameInput.value;
    const invalidChars = /[<>:"/\\|?*]/;
    
    if (invalidChars.test(filename)) {
        filenameInput.style.borderColor = '#dc3545';
        filenameInput.title = 'Tên file không được chứa ký tự: < > : " / \\ | ? *';
    } else {
        filenameInput.style.borderColor = '#e1e5e9';
        filenameInput.title = '';
    }
});

// Initialize with sample text
window.addEventListener('load', () => {
    // Check if QRCode library is loaded
    if (typeof QRCode === 'undefined') {
        console.error('QRCode library not loaded!');
        showNotification('Thư viện QRCode chưa được tải. Vui lòng kiểm tra kết nối internet và tải lại trang!', 'error');
        
        // Disable generate button
        generateBtn.disabled = true;
        generateBtn.textContent = 'Thư viện chưa sẵn sàng';
        generateBtn.style.background = '#dc3545';
    } else {
        console.log('QRCode library loaded successfully!');
        
        // Add some sample text for demonstration
        textInput.value = 'https://example.com';
        
        // Show welcome message
        setTimeout(() => {
            showNotification('Chào mừng bạn đến với QR Code Generator!', 'info');
        }, 1000);
    }
});

// Add keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + Enter to generate QR code
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        generateQRCode();
    }
    
    // Escape to clear input
    if (e.key === 'Escape') {
        textInput.value = '';
        textInput.focus();
    }
});

// Add tooltips for better UX
const tooltipElements = document.querySelectorAll('[data-tooltip]');
tooltipElements.forEach(element => {
    element.addEventListener('mouseenter', showTooltip);
    element.addEventListener('mouseleave', hideTooltip);
});

function showTooltip(e) {
    const tooltip = document.createElement('div');
    tooltip.className = 'tooltip';
    tooltip.textContent = e.target.dataset.tooltip;
    tooltip.style.cssText = `
        position: absolute;
        background: #333;
        color: white;
        padding: 8px 12px;
        border-radius: 6px;
        font-size: 0.85rem;
        z-index: 1000;
        pointer-events: none;
        white-space: nowrap;
    `;
    
    document.body.appendChild(tooltip);
    
    const rect = e.target.getBoundingClientRect();
    tooltip.style.left = rect.left + (rect.width / 2) - (tooltip.offsetWidth / 2) + 'px';
    tooltip.style.top = rect.top - tooltip.offsetHeight - 10 + 'px';
    
    e.target.tooltip = tooltip;
}

function hideTooltip(e) {
    if (e.target.tooltip) {
        e.target.tooltip.remove();
        e.target.tooltip = null;
    }
} 