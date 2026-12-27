<div dir="rtl">

# ARX Plugins

[English](README.md)

افزونه‌ها برای ARX AI و ایجنت‌های کدنویسی دیگر. فایل `plugins.json` همان فهرستی است که ARX AI در Settings → Tools نشان می‌دهد. هر افزونه آنجا با یک کلیک اجرا می‌شود و به [Node.js](https://nodejs.org) نسخهٔ 22 یا بالاتر نیاز دارد.

## نصب افزونهٔ ARX در برنامه‌های دیگر

این افزونه صفحه‌های یک برنامهٔ ARX در حال اجرا را باز و کنترل می‌کند.

</div>

```sh
# Claude Code
claude plugin marketplace add maddixmhn/arx-plugins
claude plugin install arx-os@arx-plugins

# Codex
codex mcp add arx -- npx -y --package=https://codeload.github.com/maddixmhn/arx-plugins/tar.gz/refs/tags/v0.1.1 arx-mcp
```

<div dir="rtl">

تنظیم OpenCode در [راهنمای انگلیسی](README.md) آمده است.

## افزودن یک افزونه

یک مورد با نسخهٔ دقیق بسته به `plugins.json` اضافه کنید. آزمون‌ها هر افزونه را روی لینوکس، ویندوز و مک اجرا می‌کنند. افزونه‌های دیگرِ فهرست به پروژه‌های خودشان تعلق دارند و مجوز خودشان را دارند.

</div>
