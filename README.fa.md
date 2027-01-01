# آزمایشگاه مدل‌های محلی SAWL

این پروژه یک راهنمای ایستا و دوزبانهٔ فارسی/انگلیسی برای اجرای مدل‌های زبانی محلی با `llama.cpp` روی Ubuntu است؛ از دانلود GGUF تا API محلی، اتصال Python، Embedding و RAG.

## اجرا در سیستم محلی

به Node.js یا فرایند Build نیاز نیست:

```bash
python3 -m http.server 8000
```

سپس `http://127.0.0.1:8000` را باز کن.

## انتشار در GitHub Pages

این مخزن Workflow آماده در `.github/workflows/pages.yml` دارد:

1. مخزنی با نام `sawl-local-llm-lab` بساز.
2. محتویات پروژه را به شاخهٔ `main` Push کن.
3. در **Settings → Pages**، روش انتشار را روی **GitHub Actions** قرار بده.
4. در زبانهٔ **Actions** موفقیت Workflow با نام `Deploy GitHub Pages` را بررسی کن.
5. آدرس سایت در **Settings → Pages** نمایش داده می‌شود.

## اسکریپت‌های آماده

پس از نصب Hugging Face CLI و آماده‌سازی مسیر `/mnt/d/AI/models`:

```bash
source ~/AI-tools/hf-env/bin/activate
./scripts/download-models.sh
```

اسکریپت، پنج مدل را به‌ترتیب دانلود می‌کند و فایل‌های موجود و غیرخالی را رد می‌کند. برای تغییر مسیر می‌توانی `MODEL_ROOT` را تنظیم کنی.

اجرای تعاملی Qwen 2B:

```bash
./scripts/run-qwen2b.sh
```

راه‌اندازی API محلی:

```bash
./scripts/serve-qwen2b.sh
```

## بخش‌های آموزشی

- آماده‌سازی Ubuntu و Mount کردن پارتیشن NTFS
- کامپایل CPU-only موتور `llama.cpp`
- دانلود فایل‌های دقیق GGUF با Hugging Face CLI
- شناخت Quantization و Context Window
- اجرای Qwen 3.5 2B
- راه‌اندازی `llama-server` و API سازگار با OpenAI
- اتصال با Python
- اجرای BGE-M3 برای Embedding و ساخت معماری RAG
- مدیریت مدل‌ها، بنچمارک و عیب‌یابی

## مشخصات مرجع

راهنما بر اساس Ubuntu 24.04، پردازندهٔ Intel Core i5-3470، رم 12GB، کارت GT 610 (بدون استفاده برای استنتاج) و ذخیرهٔ مدل‌ها در `/mnt/d/AI/models` نوشته شده است.

فایل‌های مدل در GitHub ذخیره نمی‌شوند. مدل‌ها و مجوزهای آن‌ها متعلق به مخزن‌های بالادستی هستند.

## نویسنده

**SAWL** — ساخته‌شده برای یادگیری، آزمایش و ساختن.
