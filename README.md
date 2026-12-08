# SmartChef 智慧冰箱與食譜推薦系統

以 Momo 小熊廚師與日系奶油色品牌風格呈現食材管理、到期提醒及內建食譜推薦。

## 使用方式
保留 index.html、style.css、script.js 與 images/（banner.png、momo.png、poster.png、vegetable-tips.png）。可透過 VS Code Live Server 或 GitHub Pages 開啟；也可直接開啟 index.html，但本機 file URL 的 localStorage 行為依瀏覽器而異。

## 推薦規則
排除過期食材，合併相同食材及相容單位，依料理類型及時間篩選。符合度為足量材料種類數除以全部材料種類數；勾選到期優先時先按即將到期材料種類數排序，再按符合度及料理時間排序，最多顯示三道。僅有鹽或油不構成推薦。食譜為一人份示範。

## 資料與限制
食材資料存於瀏覽器 localStorage，並不跨裝置或網站網址同步。保存期限不是食品安全保證。食譜來自內建資料，不使用生成式 AI API；AI 用於品牌插畫及輔助開發。勿上傳任何 API 金鑰或 .env。
