// XHS Data Extractor Content Script
console.log('XHS Extractor: Content script loaded');

// SVG Icons
const icons = {
    settings: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>`,
    close: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`,
    like: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>`,
    collect: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>`,
    comment: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>`,
    trash: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>`,
    external: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>`,
    download: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>`,
    sync: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"></polyline><polyline points="1 20 1 14 7 14"></polyline><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path></svg>`,
    database: `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path></svg>`,
    chevronLeft: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>`,
    eye: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>`,
    clearAll: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 4H8l-7 8 7 8h13a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2z"></path><line x1="18" y1="9" x2="12" y2="15"></line><line x1="12" y1="9" x2="18" y2="15"></line></svg>`
};

// Application State
let extractedData = [];
let FeishuWebhook = '';

// Initialize UI
function initUI() {
    const sidebarHtml = `
    <div id="xhs-extractor-sidebar">
      <div id="xhs-sidebar-header">
        <h2>
          ${icons.external}
          小红书数据提取
        </h2>
        <div class="xhs-header-actions">
          <button id="xhs-btn-settings" class="xhs-icon-btn" title="打开设置">${icons.settings}</button>
          <button id="xhs-btn-close" class="xhs-icon-btn" title="隐藏侧边栏">${icons.close}</button>
        </div>
      </div>
      
      <div id="xhs-sidebar-toolbar">
        <button id="xhs-btn-clear" class="xhs-btn-text xhs-text-danger">${icons.clearAll} 一键清空所有数据</button>
      </div>

      <div id="xhs-data-list">
        <!-- Items will be populated here -->
      </div>
      
      <div id="xhs-sidebar-footer">
        <button id="xhs-btn-download" class="xhs-btn-outline">${icons.download} 下载 CSV 内容</button>
        <button id="xhs-btn-sync" class="xhs-btn-primary">${icons.sync} 同步到多维表格</button>
      </div>

      <div id="xhs-toast" class="xhs-toast"></div>
    </div>
    
    <button id="xhs-toggle-btn" title="展开提取器">${icons.chevronLeft}</button>

    <!-- Preview Modal -->
    <div id="xhs-preview-modal" class="xhs-modal hidden">
      <div class="xhs-modal-content xhs-item-modal">
        <div class="xhs-modal-header">
          <h3>笔记详情预览</h3>
          <button id="xhs-modal-close" class="xhs-icon-btn" title="关闭">${icons.close}</button>
        </div>
        <div class="xhs-modal-body" id="xhs-preview-body">
          <!-- Content injected dynamically -->
        </div>
      </div>
    </div>
  `;

    const container = document.createElement('div');
    container.innerHTML = sidebarHtml;
    document.body.appendChild(container);

    // Bind Events
    document.getElementById('xhs-btn-settings').addEventListener('click', openSettings);
    document.getElementById('xhs-btn-close').addEventListener('click', toggleSidebar);
    document.getElementById('xhs-toggle-btn').addEventListener('click', toggleSidebar);
    document.getElementById('xhs-btn-download').addEventListener('click', downloadCSV);
    document.getElementById('xhs-btn-sync').addEventListener('click', syncFeishu);
    document.getElementById('xhs-btn-clear').addEventListener('click', clearAll);
    document.getElementById('xhs-modal-close').addEventListener('click', closePreview);

    // Load from storage
    chrome.storage.local.get(['extractedData'], (result) => {
        if (result.extractedData) {
            extractedData = result.extractedData;
            renderList();
        }
    });

    // Start DOM Observer
    startObserver();
}

function showToast(message, type = 'success') {
    const toast = document.getElementById('xhs-toast');
    toast.innerText = message;
    toast.className = `xhs-toast ${type} show`;
    setTimeout(() => {
        toast.className = 'xhs-toast';
    }, 2500);
}

function openSettings() {
    chrome.runtime.sendMessage({ type: 'OPEN_OPTIONS' });
}

function toggleSidebar() {
    const sidebar = document.getElementById('xhs-extractor-sidebar');
    const toggleBtn = document.getElementById('xhs-toggle-btn');

    if (sidebar.classList.contains('hidden')) {
        sidebar.classList.remove('hidden');
        toggleBtn.style.display = 'none';
    } else {
        sidebar.classList.add('hidden');
        toggleBtn.style.display = 'block';
    }
}

function clearAll() {
    if (confirm('确定要清空所有已提取的数据吗？')) {
        extractedData = [];
        saveData();
        renderList();
        showToast('已清空所有数据');
    }
}

function openPreview(index) {
    const item = extractedData[index];
    if (!item) return;

    const body = document.getElementById('xhs-preview-body');
    body.innerHTML = `
      <div class="xhs-preview-detail">
        <img src="${item.thumbnail}" alt="封面" class="xhs-preview-img"/>
        <div class="xhs-preview-info">
          <h4 class="xhs-preview-title">${item.title || '无标题'}</h4>
          <div class="xhs-item-stats">
            <div class="xhs-stat">${icons.like} ${item.likes}</div>
            <div class="xhs-stat">${icons.collect} ${item.collects}</div>
            <div class="xhs-stat">${icons.comment} ${item.comments}</div>
          </div>
          <a href="${item.url}" target="_blank" class="xhs-preview-link">🔗 查看原文</a>
          <div class="xhs-preview-content-box">
            <h5>正文内容：</h5>
            <p>${(item.content || '').replace(/\\n/g, '<br/>')}</p>
          </div>
        </div>
      </div>
    `;

    document.getElementById('xhs-preview-modal').classList.remove('hidden');
}

function closePreview() {
    document.getElementById('xhs-preview-modal').classList.add('hidden');
}

function renderList() {
    const listEl = document.getElementById('xhs-data-list');

    if (extractedData.length === 0) {
        listEl.innerHTML = `
      <div class="xhs-empty-state">
        ${icons.database}
        <p>暂未提取任何文章。<br/>打开一篇小红书笔记以自动提取数据。</p>
      </div>
    `;
        return;
    }

    listEl.innerHTML = '';
    extractedData.forEach((item, index) => {
        const itemEl = document.createElement('div');
        itemEl.className = 'xhs-data-item';
        itemEl.innerHTML = `
      <img src="${item.thumbnail}" class="xhs-item-thumb" onerror="this.src=''" alt="封面">
      <div class="xhs-item-content">
        <div class="xhs-item-title" title="${item.title}">${item.title || '无标题'}</div>
        <div class="xhs-item-stats">
          <div class="xhs-stat" title="点赞">${icons.like} ${item.likes}</div>
          <div class="xhs-stat" title="收藏">${icons.collect} ${item.collects}</div>
          <div class="xhs-stat" title="评论">${icons.comment} ${item.comments}</div>
        </div>
      </div>
      <div class="xhs-item-actions">
        <button class="xhs-item-preview" data-index="${index}" title="预览详情">${icons.eye}</button>
        <button class="xhs-item-delete" data-index="${index}" title="移除">${icons.trash}</button>
      </div>
    `;
        listEl.appendChild(itemEl);
    });

    // Bind action buttons
    document.querySelectorAll('.xhs-item-delete').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const index = Number(e.currentTarget.dataset.index);
            extractedData.splice(index, 1);
            saveData();
            renderList();
            showToast('已移除一条记录');
        });
    });

    document.querySelectorAll('.xhs-item-preview').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const index = Number(e.currentTarget.dataset.index);
            openPreview(index);
        });
    });
}

function deleteItem(index) {
    extractedData.splice(index, 1);
    saveData();
    renderList();
}

function saveData() {
    chrome.storage.local.set({ extractedData });
}

function downloadCSV() {
    if (extractedData.length === 0) {
        showToast('没有可下载的数据', 'error');
        return;
    }

    const headers = ['链接', '标题', '点赞', '收藏', '评论', '图片源链接', '正文'];
    const rows = extractedData.map(item => [
        item.url,
        `"${(item.title || '').replace(/"/g, '""')}"`,
        item.likes,
        item.collects,
        item.comments,
        `"${(item.images ? item.images.join('\n') : item.thumbnail || '').replace(/"/g, '""')}"`,
        `"${(item.content || '').replace(/"/g, '""')}"`
    ]);

    const csvContent = [headers.join(','), ...rows.map(row => row.join(','))].join('\n');

    chrome.runtime.sendMessage({ type: 'DOWNLOAD_CSV', payload: csvContent }, (response) => {
        if (response && response.success) {
            showToast('开始下载 CSV 表格');
        } else {
            showToast('下载失败，请重试', 'error');
        }
    });
}

function syncFeishu() {
    if (extractedData.length === 0) {
        showToast('没有可同步的数据', 'error');
        return;
    }

    const btn = document.getElementById('xhs-btn-sync');
    const ogHtml = btn.innerHTML;
    btn.innerHTML = '同步中...';
    btn.disabled = true;

    chrome.runtime.sendMessage({
        type: 'SYNC_FEISHU',
        payload: { data: extractedData }
    }, (response) => {
        btn.innerHTML = ogHtml;
        btn.disabled = false;

        if (response && response.success) {
            showToast('成功同步至飞书多维表格！');
        } else {
            showToast('同步失败: ' + (response.error || '未知错误，请检查配置'), 'error');
        }
    });
}

// Extraction Logic
function extractArticleData() {
    // Check if we are inside a note container
    const container = document.querySelector('.note-container') || document.querySelector('#noteContainer');
    if (!container) return;

    const titleEl = document.querySelector('#detail-title') || document.querySelector('.title');

    // Extract all images from the slider
    const imgEls = Array.from(document.querySelectorAll('.swiper-slide:not(.swiper-slide-duplicate) .note-slider-img img'));
    let images = imgEls.map(img => img.src).filter(Boolean);

    // Fallback if no slider is found
    if (images.length === 0) {
        const singleImg = document.querySelector('.note-slider-img img') || document.querySelector('.img-container img');
        if (singleImg) images.push(singleImg.src);
    }

    // Ensure unique image URLs
    images = [...new Set(images)];
    const thumbnail = images.length > 0 ? images[0] : '';
    const likeEl = document.querySelector('.engage-bar-style .left .like-wrapper .count') ||
        document.querySelector('.like-wrapper .count');
    const collectEl = document.querySelector('.engage-bar-style .left .collect-wrapper .count') ||
        document.querySelector('.collect-wrapper .count');
    const commentEl = document.querySelector('.engage-bar-style .chat-wrapper .count') ||
        document.querySelector('.chat-wrapper .count');
    const contentEl = document.querySelector('#detail-desc') || document.querySelector('.desc'); // Article content

    const title = titleEl ? titleEl.innerText.trim() : '';
    const likes = likeEl ? likeEl.innerText.trim() : '0';
    const collects = collectEl ? collectEl.innerText.trim() : '0';
    const comments = commentEl ? commentEl.innerText.trim() : '0';
    const contentText = contentEl ? (contentEl.innerText || contentEl.textContent || '').trim() : '';

    const url = window.location.href;

    // Only extract if we actually got a title and thumbnail
    if (title && thumbnail) {
        // Check if it already exists in our list
        const existingIndex = extractedData.findIndex(item => item.title === title || item.url === url);

        if (existingIndex !== -1) {
            // Update stats if changed
            const item = extractedData[existingIndex];
            if (item.likes !== likes || item.collects !== collects || item.comments !== comments || item.content !== contentText || (item.images && item.images.length !== images.length)) {
                extractedData[existingIndex] = { ...item, likes, collects, comments, thumbnail: thumbnail || item.thumbnail, images: images.length > 0 ? images : item.images, content: contentText };
                saveData();
                renderList();
            }
        } else {
            // Add new
            extractedData.unshift({
                url,
                title,
                thumbnail,
                images,
                likes,
                collects,
                comments,
                content: contentText,
                timestamp: new Date().getTime()
            });

            saveData();
            renderList();
            showToast('已成功提取并排重文章数据！');

            // Auto-open sidebar if it was hidden
            document.getElementById('xhs-extractor-sidebar').classList.remove('hidden');
            document.getElementById('xhs-toggle-btn').style.display = 'none';
        }
    }
}

// Observer to watch for DOM changes (popup appearing)
function startObserver() {
    // Use a debouncer for extraction to avoid running too many times unnecessarily
    let timeout = null;
    const observer = new MutationObserver((mutations) => {
        // Look for article container or specific elements being added
        let shouldCheck = false;
        for (const mutation of mutations) {
            if (mutation.addedNodes.length > 0) {
                shouldCheck = true;
                break;
            }
        }

        if (shouldCheck) {
            clearTimeout(timeout);
            timeout = setTimeout(() => {
                extractArticleData();
            }, 1000); // 1000ms debounce
        }
    });

    observer.observe(document.body, { childList: true, subtree: true });

    // Try extraction once on startup in case we are loaded on an article page directly
    setTimeout(extractArticleData, 1000);
}

// Ensure UI is injected when document is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initUI);
} else {
    initUI();
}
