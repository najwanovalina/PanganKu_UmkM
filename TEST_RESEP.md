# 🍳 Test Resep Dellusep AI

## Cara Test Resep

### 1. Buka Console
- Tekan `F12`
- Pilih tab **Console**
- Biarkan terbuka saat test

### 2. Test Pesan Resep

Coba kirim pesan ini satu per satu dan lihat hasilnya:

#### Test 1: Resep Ayam Goreng
**Ketik:**
```
resep ayam goreng
```

**Yang Harus Muncul di Console:**
```
Generating response for: resep ayam goreng
Lowercase: resep ayam goreng
Checking recipe keywords...
Available recipes: [list of recipes]
Found recipe match: ayam goreng
```

**Yang Harus Muncul di Chat:**
- Intro (Oke/Wah/Siap)
- Judul: Ayam Goreng Crispy
- Waktu: 45 menit
- Tingkat: Mudah
- Bahan-bahan (list)
- Cara Membuat (steps)

#### Test 2: Resep dengan Kata "Resep"
**Ketik:**
```
resep ayam
```

**Console:**
```
Detected: Recipe request
Recipe type: Ayam
```

**Chat:** Harus muncul resep ayam lengkap

#### Test 3: Langsung Sebutkan Bahan
**Ketik:**
```
ayam goreng
```

**Console:**
```
Found recipe match: ayam goreng
```

**Chat:** Resep ayam goreng lengkap

#### Test 4: Resep Lain
Coba satu per satu:

```
resep ikan
```
```
resep sayur
```
```
resep daging
```
```
resep dessert
```
```
resep cepat
```

### 3. Cek Format Resep

Setiap resep harus punya:
- ✅ Emoji judul (📖)
- ✅ Waktu (⏰)
- ✅ Tingkat kesulitan (📊)
- ✅ Bahan-bahan (🛒)
- ✅ Cara membuat (👨‍🍳)
- ✅ Penutup (✨)

### 4. Troubleshooting

#### Masalah: Tidak Muncul Resep

**Cek di Console:**
1. Apakah ada log "Checking recipe keywords..."?
2. Apakah ada log "Found recipe match"?
3. Apakah ada error?

**Jika Tidak Ada Log:**
- Fungsi `generateAIResponse` tidak dipanggil
- Cek apakah `sendMessage` bekerja

**Jika Ada Log tapi Tidak Match:**
- Keyword tidak cocok
- Coba keyword yang lebih spesifik

**Jika Match tapi Tidak Muncul:**
- Masalah di `formatRecipe`
- Cek console untuk error

#### Test Manual di Console

```javascript
// Test 1: Cek aiRecipes ada
console.log(aiRecipes);

// Test 2: Cek formatRecipe
formatRecipe(aiRecipes['ayam goreng']);

// Test 3: Test generateAIResponse
generateAIResponse('resep ayam goreng');

// Test 4: Full test
const response = generateAIResponse('resep ayam goreng');
console.log(response);
```

### 5. Keyword yang Didukung

#### Resep Ayam:
- "ayam goreng"
- "ayam bakar"
- "resep ayam"

#### Resep Ikan:
- "ikan"
- "resep ikan"

#### Resep Sayur:
- "sayur"
- "resep sayur"
- "tumis kangkung"

#### Resep Daging:
- "daging"
- "resep daging"
- "rendang"

#### Resep Cepat:
- "cepat"
- "resep cepat"
- "nasi goreng"
- "mie goreng"

#### Resep Dessert:
- "dessert"
- "kue"
- "resep dessert"

### 6. Expected Output Example

Ketik: `resep ayam goreng`

Output:
```
Oke, ayam goreng! Pilihan yang bagus! 😋 Ini resep favorit saya:

📖 Ayam Goreng Crispy

⏰ Waktu: 45 menit
📊 Tingkat: Mudah

🛒 Bahan-bahan:
• 500g ayam fillet
• 2 sdm tepung terigu
• 1 sdm tepung maizena
• Bawang putih 3 siung
• Garam
• Merica

👨‍🍳 Cara Membuat:
1. Marinasi ayam dengan bumbu halus 30 menit
2. Balur dengan campuran tepung
3. Goreng dengan api sedang hingga kecoklatan
4. Tiriskan dan sajikan hangat

✨ Selamat mencoba! Jika ada pertanyaan, tanya saja!
```

### 7. Quick Test Commands

Paste di console untuk test cepat:

```javascript
// Test semua resep
const testRecipes = [
    'resep ayam goreng',
    'resep ikan',
    'resep sayur',
    'resep daging',
    'resep dessert',
    'resep cepat'
];

testRecipes.forEach(msg => {
    console.log('\n=== Testing:', msg, '===');
    const response = generateAIResponse(msg);
    console.log(response.substring(0, 100) + '...');
});
```

### 8. Jika Masih Tidak Muncul

1. **Hard Refresh:** `Ctrl+Shift+R`
2. **Clear Cache:** `Ctrl+Shift+Delete`
3. **Check aiRecipes:**
   ```javascript
   console.log('aiRecipes:', aiRecipes);
   console.log('Keys:', Object.keys(aiRecipes));
   ```
4. **Check formatRecipe:**
   ```javascript
   console.log('formatRecipe:', typeof formatRecipe);
   ```

### 9. Success Criteria

✅ **PASS** jika:
- Console menunjukkan "Found recipe match"
- Resep muncul dengan format lengkap
- Ada bahan dan cara membuat
- Tidak ada error di console

❌ **FAIL** jika:
- Tidak ada log di console
- Resep tidak muncul
- Format tidak lengkap
- Ada error

---

**Catatan:** Jika test manual di console berhasil tapi di chat tidak, masalahnya ada di `addChatMessage` atau `sendMessage`.
