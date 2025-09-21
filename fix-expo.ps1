# ===============================================
# PowerShell Script to fix Expo + Reanimated issues
# ===============================================

Write-Host "🔹 Step 1: حذف node_modules و package-lock.json"
Remove-Item -Recurse -Force node_modules
Remove-Item -Force package-lock.json

Write-Host "🔹 Step 2: تثبيت Expo SDK 53"
npm install expo@53.0.22

Write-Host "🔹 Step 3: تثبيت الباكدجات المتوافقة مع Expo 53"
npx expo install react-native@0.79.6 react-native-gesture-handler@~2.24.0 react-native-reanimated@~3.17.4 @types/react-native

Write-Host "🔹 Step 4: تعديل babel.config.js تلقائياً"
$babelPath = ".\babel.config.js"

if (Test-Path $babelPath) {
    (Get-Content $babelPath) |
    ForEach-Object { $_ -replace "'react-native-worklets/plugin'", "'react-native-reanimated/plugin'" } |
    Set-Content $babelPath
    Write-Host "✅ babel.config.js تم تحديثه"
} else {
    Write-Host "⚠️ babel.config.js مش موجود. أنشئه باليد بالصيغة الصحيحة"
}

Write-Host "🔹 Step 5: مسح cache وتشغيل المشروع"
npx expo start -c
