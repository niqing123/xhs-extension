document.addEventListener('DOMContentLoaded', restoreOptions);
document.getElementById('saveBtn').addEventListener('click', saveOptions);

function saveOptions() {
    const feishuConfig = {
        appId: document.getElementById('appId').value.trim(),
        appSecret: document.getElementById('appSecret').value.trim(),
        appToken: document.getElementById('appToken').value.trim(),
        tableId: document.getElementById('tableId').value.trim()
    };

    chrome.storage.local.set({ feishuConfig }, () => {
        const status = document.getElementById('status');
        status.textContent = '设置保存成功！';
        status.className = 'toast show success';
        setTimeout(() => {
            status.className = 'toast';
        }, 3000);
    });
}

function restoreOptions() {
    chrome.storage.local.get(['feishuConfig'], (result) => {
        if (result.feishuConfig) {
            document.getElementById('appId').value = result.feishuConfig.appId || '';
            document.getElementById('appSecret').value = result.feishuConfig.appSecret || '';
            document.getElementById('appToken').value = result.feishuConfig.appToken || '';
            document.getElementById('tableId').value = result.feishuConfig.tableId || '';
        }
    });
}
