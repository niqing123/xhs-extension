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
    chrome.storage.local.get(['feishuConfig'], async (result) => {
      const config = result.feishuConfig;
      if (!config || !config.appId || !config.appSecret || !config.appToken || !config.tableId) {
        sendResponse({ success: false, error: '请在选项页面中配置完整的飞书多维表格参数' });
        return;
      }

      try {
        // 1. Get Tenant Access Token
        const tokenRes = await fetch('https://open.feishu.cn/open-apis/auth/v3/tenant_access_token/internal', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json; charset=utf-8' },
          body: JSON.stringify({
            app_id: config.appId,
            app_secret: config.appSecret
          })
        });

        const tokenData = await tokenRes.json();
        if (tokenData.code !== 0) throw new Error(tokenData.msg);

        const accessToken = tokenData.tenant_access_token;

        // 2. Format Data for Bitable
        const records = data.map(item => ({
          fields: {
            "标题": item.title,
            "链接": {
              text: "文章链接",
              link: item.url
            },
            "点赞": parseInt(item.likes.replace(/,/g, '') || 0),
            "收藏": parseInt(item.collects.replace(/,/g, '') || 0),
            "评论": parseInt(item.comments.replace(/,/g, '') || 0),
            "封面": item.images && item.images.length > 0 ? item.images.join('\n') : item.thumbnail,
            "正文": item.content || ""
          }
        }));

        // 3. Batch Create Records
        const batchUrl = `https://open.feishu.cn/open-apis/bitable/v1/apps/${config.appToken}/tables/${config.tableId}/records/batch_create`;

        const batchRes = await fetch(batchUrl, {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${accessToken}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ records })
        });

        const batchData = await batchRes.json();
        if (batchData.code !== 0) throw new Error(batchData.msg);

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
