chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.type === 'DOWNLOAD_CSV') {
    const blobString = request.payload;
    const url = 'data:text/csv;charset=utf-8,\uFEFF' + encodeURIComponent(blobString);

    chrome.downloads.download({
      url: url,
      filename: `xhs_data_${new Date().getTime()}.csv`,
      saveAs: true
    }, (downloadId) => {
      if (chrome.runtime.lastError) {
        sendResponse({ success: false, error: chrome.runtime.lastError.message });
      } else {
        sendResponse({ success: true, downloadId });
      }
    });
    return true; // Keep message channel open for async response
  }

  if (request.type === 'SYNC_FEISHU') {
    const { data } = request.payload;

    // Check Config
    chrome.storage.local.get(['webhookConfig'], async (result) => {
      const config = result.webhookConfig;
      
      if (!config || !config.webhookUrl) {
        sendResponse({ success: false, error: '请在选项页面中配置 n8n Webhook URL' });
        return;
      }

      try {
        // Format Data for Webhook
        const records = data.map(item => ({
            "标题": item.title,
            "链接": item.url,
            "点赞": parseInt(item.likes.replace(/,/g, '') || 0),
            "收藏": parseInt(item.collects.replace(/,/g, '') || 0),
            "评论": parseInt(item.comments.replace(/,/g, '') || 0),
            "封面": item.images && item.images.length > 0 ? item.images.join('\n') : item.thumbnail,
            "正文": item.content || ""
        }));

        // Send to Webhook
        const batchRes = await fetch(config.webhookUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ records })
        });

        if (!batchRes.ok) {
           throw new Error(`Webhook 请求失败: ${batchRes.status} ${batchRes.statusText}`);
        }

        // Try to parse JSON response if possible
        let batchData;
        try {
          batchData = await batchRes.json();
        } catch(e) {
          batchData = { message: "Success" };
        }

        sendResponse({ success: true, result: batchData });

      } catch (error) {
        sendResponse({ success: false, error: error.message });
      }
    });

    return true; // Keep message channel open for async response
  }

  if (request.type === 'OPEN_OPTIONS') {
    chrome.runtime.openOptionsPage();
  }
});
