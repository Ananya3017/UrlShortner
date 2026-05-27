document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const shortenForm = document.getElementById('shorten-form');
    const urlInput = document.getElementById('url-input');
    const submitBtn = document.getElementById('submit-btn');
    const refreshBtn = document.getElementById('refresh-btn');
    const urlTableBody = document.getElementById('url-table-body');
    
    // Stats elements
    const statTotalLinks = document.getElementById('stat-total-links');
    const statTotalClicks = document.getElementById('stat-total-clicks');
    const statAvgClicks = document.getElementById('stat-avg-clicks');
    
    // Modal elements
    const urlModal = document.getElementById('url-modal');
    const modalCloseBtn = document.getElementById('close-modal-btn');
    const modalQrImage = document.getElementById('modal-qr-image');
    const modalOriginalUrl = document.getElementById('modal-original-url');
    const modalShortUrl = document.getElementById('modal-short-url');
    const modalClicks = document.getElementById('modal-clicks');
    const modalCopyBtn = document.getElementById('modal-copy-btn');
    
    // Toast container
    const toastContainer = document.getElementById('toast-container');

    // Local state
    let urls = [];

    // Helper: Show Toast
    function showToast(message, type = 'success') {
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        
        const icon = document.createElement('i');
        if (type === 'success') {
            icon.className = 'fa-solid fa-circle-check';
        } else {
            icon.className = 'fa-solid fa-circle-exclamation';
        }
        
        const text = document.createElement('span');
        text.textContent = message;
        
        toast.appendChild(icon);
        toast.appendChild(text);
        toastContainer.appendChild(toast);
        
        // Remove after 3s
        setTimeout(() => {
            toast.style.animation = 'toast-in 0.3s reverse forwards';
            setTimeout(() => {
                toast.remove();
            }, 300);
        }, 3000);
    }

    // Helper: Build Full Short URL from Code
    function buildShortUrl(code) {
        return `${window.location.origin}/${code}`;
    }

    // Calculate and update dashboard stats
    function updateStats() {
        const total = urls.length;
        const clicks = urls.reduce((sum, item) => sum + (item.clickCount || 0), 0);
        const avg = total > 0 ? (clicks / total).toFixed(1) : '0.0';

        statTotalLinks.textContent = total;
        statTotalClicks.textContent = clicks;
        statAvgClicks.textContent = avg;
    }

    // Fetch all URLs
    async function fetchUrls() {
        try {
            const response = await fetch('/api/urls');
            if (!response.ok) {
                throw new Error('Failed to load history');
            }
            urls = await response.json();
            
            // Sort by id descending (newest first)
            urls.sort((a, b) => b.id - a.id);
            
            renderUrls();
            updateStats();
        } catch (error) {
            console.error('Error fetching URLs:', error);
            showToast('Could not load URL history', 'error');
        }
    }

    // Render URL list to table
    function renderUrls() {
        if (urls.length === 0) {
            urlTableBody.innerHTML = `
                <tr class="empty-row">
                    <td colspan="4">
                        <div class="empty-state">
                            <i class="fa-regular fa-folder-open empty-icon"></i>
                            <p>No links shortened yet. Paste a link above to get started!</p>
                        </div>
                    </td>
                </tr>
            `;
            return;
        }

        urlTableBody.innerHTML = urls.map(item => {
            const shortUrl = buildShortUrl(item.shortCode);
            return `
                <tr>
                    <td>
                        <div class="original-url-cell text-truncate" title="${item.originalUrl}">
                            ${escapeHtml(item.originalUrl)}
                        </div>
                    </td>
                    <td>
                        <a href="${shortUrl}" target="_blank" class="short-url-link">
                            ${shortUrl}
                            <i class="fa-solid fa-arrow-up-right-from-square" style="font-size: 0.75rem;"></i>
                        </a>
                    </td>
                    <td>
                        <span class="click-badge">${item.clickCount || 0}</span>
                    </td>
                    <td>
                        <div class="actions-cell">
                            <button class="btn btn-secondary btn-sm btn-icon-only copy-btn" data-url="${shortUrl}" title="Copy Link">
                                <i class="fa-regular fa-copy"></i>
                            </button>
                            <button class="btn btn-secondary btn-sm btn-icon-only inspect-btn" data-id="${item.id}" title="Inspect Stats & QR">
                                <i class="fa-solid fa-circle-info"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `;
        }).join('');

        // Attach event listeners to dynamic buttons
        document.querySelectorAll('.copy-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const url = e.currentTarget.getAttribute('data-url');
                copyToClipboard(url);
            });
        });

        document.querySelectorAll('.inspect-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.currentTarget.getAttribute('data-id'));
                const item = urls.find(u => u.id === id);
                if (item) {
                    openModal(item);
                }
            });
        });
    }

    // Clipboard Copy Helper
    function copyToClipboard(text) {
        navigator.clipboard.writeText(text).then(() => {
            showToast('Short URL copied to clipboard!');
        }).catch(err => {
            console.error('Failed to copy: ', err);
            showToast('Failed to copy link', 'error');
        });
    }

    // Modal Control
    function openModal(item) {
        const shortUrl = buildShortUrl(item.shortCode);
        
        // Use a public QR code generation API
        modalQrImage.src = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(shortUrl)}`;
        
        modalOriginalUrl.textContent = item.originalUrl;
        modalOriginalUrl.href = item.originalUrl;
        modalShortUrl.value = shortUrl;
        modalClicks.textContent = `${item.clickCount || 0} click${item.clickCount === 1 ? '' : 's'}`;
        
        // Attach copy button inside modal
        modalCopyBtn.onclick = () => {
            copyToClipboard(shortUrl);
        };
        
        urlModal.classList.add('active');
    }

    function closeModal() {
        urlModal.classList.remove('active');
    }

    // HTML Escape Helper to prevent XSS
    function escapeHtml(string) {
        return String(string).replace(/&/g, '&amp;')
                            .replace(/</g, '&lt;')
                            .replace(/>/g, '&gt;')
                            .replace(/"/g, '&quot;')
                            .replace(/'/g, '&#39;');
    }

    // Form Submit: Shorten URL
    shortenForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const originalUrl = urlInput.value.trim();
        if (!originalUrl) return;

        // Change submit button state to loading
        submitBtn.disabled = true;
        const originalBtnHTML = submitBtn.innerHTML;
        submitBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> <span>Shortening...</span>`;

        try {
            const response = await fetch('/shorten', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ url: originalUrl })
            });

            if (!response.ok) {
                throw new Error('Shortening failed');
            }

            const data = await response.json();
            showToast('Link shortened successfully!');
            urlInput.value = '';
            
            // Reload history list
            await fetchUrls();

            // Find the newly created item to inspect
            const newItem = urls.find(u => u.shortCode === data.shortCode);
            if (newItem) {
                openModal(newItem);
            }
        } catch (error) {
            console.error('Error shortening URL:', error);
            showToast('Could not shorten URL. Check network connection.', 'error');
        } finally {
            // Restore button
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnHTML;
        }
    });

    // Refresh Button Click
    refreshBtn.addEventListener('click', () => {
        fetchUrls();
        showToast('History refreshed!');
    });

    // Close Modal Events
    modalCloseBtn.addEventListener('click', closeModal);
    urlModal.addEventListener('click', (e) => {
        if (e.target === urlModal) {
            closeModal();
        }
    });

    // Initial Load
    fetchUrls();
});
