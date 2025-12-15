
// ===== ملف admin/admin.js المبسط والموثوق =====
const API_BASE = '/api';

// 1. الدالة لفتح النافذة
function openAddForm(type = 'articles') {
    console.log('فتح نافذة:', type);
    
    const modal = document.getElementById('addModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalForm = document.getElementById('modalForm');
    
    if (!modal) { alert('النافذة غير موجودة!'); return; }
    
    // وضع العنوان
    modalTitle.textContent = 'إضافة ' + getTypeName(type);
    
    // وضع النموذج المناسب
    modalForm.innerHTML = getFormHTML(type);
    
    // إظهار النافذة
    modal.style.display = 'flex';
}

// 2. توليد النماذج (بدون أي أخطاء)
function getFormHTML(type) {
    if (type === 'articles') {
        return `
            <form onsubmit="submitForm(event)">
                <input type="hidden" name="type" value="articles">
                
                <div class="form-group">
                    <label>عنوان المقال *</label>
                    <input type="text" name="title" required class="form-control" placeholder="أدخل العنوان">
                </div>
                
                <div class="form-group">
                    <label>محتوى المقال</label>
                    <textarea name="content" rows="6" class="form-control" placeholder="اكتب محتوى المقال هنا"></textarea>
                </div>
                
                <div class="form-group">
                    <label>التاريخ</label>
                    <input type="date" name="date" class="form-control">
                </div>
                
                <div class="form-group">
                    <label>صورة المقال (اختياري)</label>
                    <input type="file" name="image" accept="image/*" class="form-control">
                </div>
                
                <div class="form-actions">
                    <button type="button" onclick="closeModal()" class="btn btn-cancel">إلغاء</button>
                    <button type="submit" class="btn btn-save">إضافة المقال</button>
                </div>
            </form>
        `;
    }
    
    if (type === 'books') {
        return `
            <form onsubmit="submitForm(event)">
                <input type="hidden" name="type" value="books">
                
                <div class="form-group">
                    <label>عنوان الكتاب *</label>
                    <input type="text" name="title" required class="form-control" placeholder="أدخل عنوان الكتاب">
                </div>
                
                <div class="form-group">
                    <label>المؤلف</label>
                    <input type="text" name="author" class="form-control" placeholder="اسم المؤلف">
                </div>
                
                <div class="form-group">
                    <label>وصف الكتاب</label>
                    <textarea name="description" rows="4" class="form-control" placeholder="وصف مختصر للكتاب"></textarea>
                </div>
                
                <div class="form-group">
                    <label>سنة النشر</label>
                    <input type="text" name="year" class="form-control" placeholder="مثال: 2024">
                </div>
                
                <div class="form-group">
                    <label>ملف الكتاب (PDF) *</label>
                    <input type="file" name="file" accept=".pdf" required class="form-control">
                    <small style="color:#666;">الحد الأقصى 10MB</small>
                </div>
                
                <div class="form-group">
                    <label>صورة الغلاف (اختياري)</label>
                    <input type="file" name="cover" accept="image/*" class="form-control">
                </div>
                
                <div class="form-actions">
                    <button type="button" onclick="closeModal()" class="btn btn-cancel">إلغاء</button>
                    <button type="submit" class="btn btn-save">إضافة الكتاب</button>
                </div>
            </form>
        `;
    }
    
    if (type === 'weekly-meetings') {
        return `
            <form onsubmit="submitForm(event)">
                <input type="hidden" name="type" value="weekly-meetings">
                
                <div class="form-group">
                    <label>عنوان اللقاء *</label>
                    <input type="text" name="title" required class="form-control" placeholder="عنوان اللقاء الأسبوعي">
                </div>
                
                <div class="form-group">
                    <label>تاريخ اللقاء</label>
                    <input type="date" name="date" class="form-control">
                </div>
                
                <div class="form-group">
                    <label>عدد الحضور</label>
                    <input type="number" name="attendees" class="form-control" value="0" min="0">
                </div>
                
                <div class="form-group">
                    <label>ملخص اللقاء</label>
                    <textarea name="summary" rows="4" class="form-control" placeholder="تلخيص ما دار في اللقاء"></textarea>
                </div>
                
                <div class="form-group">
                    <label>النقاط الرئيسية</label>
                    <textarea name="points" rows="3" class="form-control" placeholder="اكتب كل نقطة في سطر جديد"></textarea>
                    <small style="color:#666;">افصل بين النقاط بالدخول لسطر جديد</small>
                </div>
                
                <div class="form-group">
                    <label>ملف مرفق (اختياري)</label>
                    <input type="file" name="attachment" class="form-control">
                </div>
                
                <div class="form-actions">
                    <button type="button" onclick="closeModal()" class="btn btn-cancel">إلغاء</button>
                    <button type="submit" class="btn btn-save">إضافة اللقاء</button>
                </div>
            </form>
        `;
    }
    
    return '<p style="color:red; padding:20px;">نوع غير معروف!</p>';
}

// 3. دالة إرسال النموذج
async function submitForm(event) {
    event.preventDefault();
    console.log('جاري الإرسال...');
    
    const form = event.target;
    const formData = new FormData(form);
    const type = formData.get('type');
    
    try {
        const response = await fetch(API_BASE + '/' + type, {
            method: 'POST',
            body: formData
        });
        
        const result = await response.json();
        
        if (response.ok) {
            alert('✅ تم الإضافة بنجاح!');
            closeModal();
            // إعادة تحميل الصفحة لرؤية التحديث
            setTimeout(() => location.reload(), 500);
        } else {
            alert('❌ خطأ: ' + (result.error || 'فشل الإضافة'));
        }
    } catch (error) {
        console.error('Error:', error);
        alert('❌ خطأ في الاتصال بالسيرفر. تأكد من تشغيل السيرفر.');
    }
}

// 4. دوال مساعدة
function getTypeName(type) {
    const names = {
        'articles': 'مقال',
        'books': 'كتاب', 
        'weekly-meetings': 'لقاء'
    };
    return names[type] || 'عنصر';
}

function closeModal() {
    const modal = document.getElementById('addModal');
    if (modal) modal.style.display = 'none';
}

// 5. الربط مع الأحداث عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    console.log('✅ admin.js جاهز');
    
    // إغلاق النافذة بالزر ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') closeModal();
    });
    
    // إغلاق النافذة عند النقر خارجها
    const modal = document.getElementById('addModal');
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === this) closeModal();
        });
    }
});