# 🧪 Langkah-langkah Test Dellusep AI

## Step 1: Buka Halaman
1. Buka `index.html` di browser (Chrome/Firefox/Edge)
2. Tunggu sampai halaman fully loaded
3. Scroll ke bagian **Dellusep AI** (paling bawah sebelum footer)

## Step 2: Buka Console
1. Tekan `F12` di keyboard
2. Klik tab **Console**
3. Lihat apakah ada pesan error (warna merah)

### Yang Harus Muncul di Console:
```
✓ All features loaded successfully! 🚀
✓ Dellusep AI initialized and ready!
✓ sendMessage function is defined
✓ window.sendMessage is accessible
=== Inline Script Loaded ===
Testing sendMessage availability...
typeof window.sendMessage: function
✓ sendMessage is ready!
```

## Step 3: Test dengan Tombol Test
1. Di header chat Dellusep AI, ada tombol dengan icon 🧪 (flask)
2. Klik tombol tersebut
3. Harus muncul pesan di chat

### Jika Muncul Alert:
- "Fungsi belum siap" → Tunggu 2-3 detik, coba lagi
- "Element tidak ditemukan" → Refresh halaman (Ctrl+F5)

## Step 4: Test Ketik Pesan
1. Klik di input box (kotak putih di bawah chat)
2. Ketik: **"Halo"**
3. Tekan **Enter** atau klik tombol **kirim** (✈️)

### Yang Harus Terjadi:
1. Pesan "Halo" muncul di chat (background biru/ungu)
2. Muncul animasi typing (3 dots bergerak)
3. Setelah 1-2 detik, AI merespons

## Step 5: Test Berbagai Pesan

Coba kirim pesan ini satu per satu:

### Test 1: Greeting
```
Halo
```
**Expected**: AI menyapa dengan ramah

### Test 2: Resep
```
Resep ayam goreng
```
**Expected**: AI memberikan resep lengkap

### Test 3: Bahan
```
Aku punya ayam
```
**Expected**: AI memberikan saran resep

### Test 4: Tips
```
Tips memasak
```
**Expected**: AI memberikan tips

### Test 5: Cepat
```
Butuh resep cepat
```
**Expected**: AI memberikan resep 10-20 menit

## Troubleshooting

### Masalah 1: Tidak Ada Respon
**Coba:**
1. Refresh halaman (Ctrl+F5)
2. Clear cache browser
3. Coba browser lain

### Masalah 2: Error di Console
**Screenshot error dan cek:**
- Apakah `script.js` ter-load? (Tab Network)
- Apakah ada typo di console?

### Masalah 3: Input Tidak Bisa Diklik
**Coba:**
1. Scroll ke section Dellusep AI
2. Klik langsung di kotak input
3. Jika masih tidak bisa, refresh halaman

### Masalah 4: Tombol Kirim Tidak Bekerja
**Test di Console:**
```javascript
window.sendMessage()
```
Jika muncul error, screenshot dan laporkan.

## Manual Test di Console

Jika semua cara di atas gagal, test manual:

### Test 1: Cek Element
```javascript
document.getElementById('ai-chat-input')
document.getElementById('ai-chat-messages')
document.querySelector('.ai-send-btn')
```
Semua harus return element, bukan `null`.

### Test 2: Cek Function
```javascript
typeof window.sendMessage
```
Harus return: `"function"`

### Test 3: Set Input & Send
```javascript
document.getElementById('ai-chat-input').value = 'Test pesan';
window.sendMessage();
```
Pesan harus muncul di chat.

### Test 4: Manual Add Message
```javascript
const messages = document.getElementById('ai-chat-messages');
const div = document.createElement('div');
div.innerHTML = '<p>Test manual message</p>';
messages.appendChild(div);
```
Pesan harus muncul di chat.

## Expected Behavior

### Saat Kirim Pesan:
1. ✅ Input box dikosongkan
2. ✅ Pesan user muncul di chat (kanan/biru)
3. ✅ Typing indicator muncul
4. ✅ Setelah 1-2 detik, typing hilang
5. ✅ Pesan AI muncul (kiri/ungu)
6. ✅ Chat auto-scroll ke bawah

### Saat Klik Clear:
1. ✅ Semua pesan dihapus
2. ✅ Muncul welcome message baru
3. ✅ Quick suggestion buttons muncul

## Success Criteria

✅ **PASS** jika:
- Bisa ketik dan kirim pesan
- AI merespons dalam 1-3 detik
- Pesan muncul dengan benar
- Typing indicator bekerja
- Clear chat bekerja

❌ **FAIL** jika:
- Tidak bisa ketik
- Tombol tidak bekerja
- Tidak ada respons
- Error di console
- Pesan tidak muncul

## Next Steps

Jika **PASS**: 
- ✅ Coba berbagai pertanyaan
- ✅ Test semua fitur AI
- ✅ Enjoy! 🎉

Jika **FAIL**:
- 📸 Screenshot console errors
- 📸 Screenshot network tab
- 📝 Catat browser & versi
- 🔄 Coba `test-ai.html`

## Quick Commands

Paste di console untuk quick actions:

```javascript
// Force test send
document.getElementById('ai-chat-input').value = 'Test';
window.sendMessage();

// Check all elements
console.log({
  input: document.getElementById('ai-chat-input'),
  messages: document.getElementById('ai-chat-messages'),
  button: document.querySelector('.ai-send-btn'),
  sendFunction: typeof window.sendMessage
});

// Manual clear
document.getElementById('ai-chat-messages').innerHTML = '<p>Cleared</p>';
```

---

**Catatan**: Jika mengikuti semua langkah dan masih gagal, kemungkinan ada masalah dengan browser atau file corrupted. Coba download ulang atau gunakan browser berbeda.
