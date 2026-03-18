document.addEventListener('DOMContentLoaded', restoreOptions);
document.getElementById('saveBtn').addEventListener('click', saveOptions);

function saveOptions() {
    const webhookConfig = {
        webhookUrl: document.getElementById('webhookUrl').value.trim()
    };

    chrome.storage.local.set({ webhookConfig }, () => {
        const status = document.getElementById('status');
        status.textContent = '设置保存成功！';
        status.className = 'toast show success';
        setTimeout(() => {
            status.className = 'toast';
        }, 3000);
    });
}

function restoreOptions() {
    chrome.storage.local.get(['webhookConfig'], (result) => {
        if (result.webhookConfig) {
            document.getElementById('webhookUrl').value = result.webhookConfig.webhookUrl || '';
        }
    });
}
