# 🔧 Troubleshooting Guide - Dellusep AI

## Masalah: Tidak Bisa Mengirim Pesan

### Langkah-langkah Debugging:

#### 1. Buka Browser Console
- **Chrome/Edge**: Tekan `F12` atau `Ctrl+Shift+I`
- **Firefox**: Tekan `F12` atau `Ctrl+Shift+K`
- Pilih tab "Console"

#### 2. Cek Error Messages
Lihat apakah ada error di console:
```
✓ All features loaded successfully! 🚀
✓ Dellusep AI initialized and ready!
✓ sendMessage function is defined
✓ window.sendMessage is accessible
✓ AI chat input initialized
✓ AI send button initialized
```

Jika ada error, catat pesannya.

#### 3. Test Fungsi Secara Manual

Di console browser, ketik:
```javascript
// Test 1: Cek apakah input ada
document.getElementById('ai-chat-input')
// Harus return: <input id="ai-chat-input" ...>

// Test 2: Cek apakah fungsi ada
typeof sendMessage
// Harus return: "function"

// Test 3: Test kirim pesan
sendMessage()
// Atau dengan pesan:
document.getElementById('ai-chat-input').value = 'Test';
sendMessage();
```

#### 4. Cek Element HTML

Di console, ketik:
```javascript
// Cek messages container
document.getElementById('ai-chat-messages')

// Cek input
document.getElementById('ai-chat-input')

// Cek button
document.querySelector('.ai-send-btn')
```

Semua harus return element, bukan `null`.

### Solusi Umum:

#### Solusi 1: Refresh Halaman
1. Tekan `Ctrl+F5` (hard refresh)
2. Atau `Ctrl+Shift+R`
3. Ini akan clear cache dan reload semua file

#### Solusi 2: Clear Browser Cache
1. Tekan `Ctrl+Shift+Delete`
2. Pilih "Cached images and files"
3. Clear data
4. Refresh halaman

#### Solusi 3: Cek File JavaScript
Pastikan `script.js` ter-load dengan benar:
1. Buka Developer Tools (F12)
2. Tab "Network"
3. Refresh halaman
4. Cari `script.js`
5. Status harus `200 OK`

#### Solusi 4: Test dengan File Test
1. Buka `test-ai.html` di browser
2. Coba kirim pesan
3. Jika berhasil, masalah ada di integrasi
4. Jika gagal, masalah ada di browser/setup

### Masalah Spesifik:

#### A. Input Tidak Merespons
**Gejala**: Ketik di input box, tekan Enter, tidak terjadi apa-apa

**Solusi**:
1. Cek console untuk error
2. Pastikan script.js ter-load
3. Test dengan klik tombol kirim
4. Jika tombol juga tidak bekerja, reload halaman

#### B. Pesan Tidak Muncul
**Gejala**: Pesan terkirim tapi tidak muncul di chat

**Solusi**:
```javascript
// Di console, test:
addChatMessage('Test message', true);
```

Jika muncul, masalah di `sendMessage()`.
Jika tidak muncul, masalah di `addChatMessage()`.

#### C. AI Tidak Merespons
**Gejala**: Pesan user muncul, tapi AI tidak balas

**Solusi**:
```javascript
// Test AI response:
generateAIResponse('halo');
```

Harus return string response.

#### D. Typing Indicator Stuck
**Gejala**: Animasi "typing" tidak hilang

**Solusi**:
```javascript
// Manual remove:
removeTypingIndicator();
```

### Cek Kompatibilitas Browser:

#### Browser yang Didukung:
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Edge 90+
- ✅ Safari 14+
- ✅ Opera 76+

#### Fitur yang Dibutuhkan:
- JavaScript enabled
- LocalStorage enabled
- ES6 support (arrow functions, template literals)

### Test Kompatibilitas:

```javascript
// Di console:
// Test 1: LocalStorage
typeof localStorage !== 'undefined'
// Harus: true

// Test 2: Arrow functions
(() => true)()
// Harus: true

// Test 3: Template literals
`test ${1+1}`
// Harus: "test 2"
```

### Debugging Step-by-Step:

#### Step 1: Verifikasi HTML
```javascript
console.log('Input:', document.getElementById('ai-chat-input'));
console.log('Messages:', document.getElementById('ai-chat-messages'));
console.log('Button:', document.querySelector('.ai-send-btn'));
```

#### Step 2: Verifikasi Functions
```javascript
console.log('sendMessage:', typeof sendMessage);
console.log('addChatMessage:', typeof addChatMessage);
console.log('generateAIResponse:', typeof generateAIResponse);
```

#### Step 3: Test Manual Send
```javascript
// Set input value
document.getElementById('ai-chat-input').value = 'Test pesan';

// Call sendMessage
sendMessage();

// Check if message appears
document.querySelectorAll('.ai-message').length
// Harus bertambah
```

### Jika Masih Tidak Bisa:

#### 1. Cek File Structure
```
project/
├── index.html
├── style.css
├── script.js
└── test-ai.html
```

#### 2. Cek Script Tag di HTML
```html
<script src="script.js"></script>
```

Harus ada sebelum `</body>`.

#### 3. Cek Console Errors
Catat semua error dan warning.

#### 4. Test di Browser Lain
Coba di Chrome, Firefox, atau Edge.

### Contact & Support:

Jika masih ada masalah:
1. Screenshot console errors
2. Screenshot network tab
3. Catat langkah yang sudah dicoba
4. Browser & versi yang digunakan

### Quick Fix Commands:

Paste di console untuk quick fix:

```javascript
// Force reload scripts
location.reload(true);

// Clear all event listeners and re-attach
document.getElementById('ai-chat-input').replaceWith(
    document.getElementById('ai-chat-input').cloneNode(true)
);

// Re-initialize
document.getElementById('ai-chat-input').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') sendMessage();
});

document.querySelector('.ai-send-btn').addEventListener('click', sendMessage);
```

### Prevention:

Untuk mencegah masalah di masa depan:
1. Selalu hard refresh setelah update code
2. Clear cache secara berkala
3. Test di multiple browsers
4. Gunakan browser console untuk debugging
5. Backup code sebelum perubahan besar

---

**Catatan**: Jika menggunakan `test-ai.html` dan berhasil, berarti setup browser Anda OK. Masalah ada di integrasi dengan main website.
