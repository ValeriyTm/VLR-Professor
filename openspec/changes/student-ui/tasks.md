# Tasks

## 1. Р”РІРёР¶РѕРє: discard Рё hasActiveExam

- [x] 1.1 [test] РўРµСЃС‚С‹ `sessions.ts`: `discard` СѓРґР°Р»СЏРµС‚ СЃРµСЃСЃРёСЋ
      Р±РµР· Р·Р°РїРёСЃРё РІ `exam_results`; `hasActiveExam` true/false РґР»СЏ
      exam Рё practice СЃРµСЃСЃРёР№
- [x] 1.2 [code] `SessionStore.discard()` + `hasActiveExam()`,
      IPC `exam:discard` (zod), РєР°РЅР°Р» РІ preload/types, С‚РµСЃС‚ IPC
      discard

## 2. Main: РїРµСЂРµС…РІР°С‚ close/minimize

- [x] 2.1 [test] РўРµСЃС‚С‹: `main.ts`-Р»РѕРіРёРєР° РїРµСЂРµС…РІР°С‚Р° вЂ” РїСЂРё Р°РєС‚РёРІРЅРѕР№
      exam-СЃРµСЃСЃРёРё close preventDefault + send СЃРѕР±С‹С‚РёСЏ; РїСЂРё
      practice/Р±РµР· СЃРµСЃСЃРёР№ вЂ” РѕР±С‹С‡РЅРѕРµ РїРѕРІРµРґРµРЅРёРµ (РІС‹РґРµР»РёС‚СЊ
      С‚РµСЃС‚РёСЂСѓРµРјСѓСЋ С„СѓРЅРєС†РёСЋ `shouldInterceptClose(store)` РёР»Рё
      РїРѕРєСЂС‹С‚СЊ С‡РµСЂРµР· SessionStore.hasActiveExam)
- [x] 2.2 [code] `SessionStore` СЃРѕР·РґР°С‘С‚СЃСЏ РІ `main.ts`, РїСЂРѕР±СЂРѕСЃ РІ
      `registerIpcHandlers` С‡РµСЂРµР· `IpcDeps`; `win.on('close')` в†’
      preventDefault + `webContents.send('exam:antiCheatEvent')`;
      `win.on('minimize')` в†’ send; preload `exam.onAntiCheatEvent`

## 3. Р’С…РѕРґ Рё Р›Рљ СЃС‚СѓРґРµРЅС‚Р°

- [x] 3.1 [code] `StudentLogin.tsx`: РіСЂСѓРїРїС‹ в†’ СЃС‚СѓРґРµРЅС‚ в†’ РїР°СЂРѕР»СЊ
      (СѓСЃС‚Р°РЅРѕРІРєР°/РІРІРѕРґ РїРѕ `passwordHash`, РѕС€РёР±РєРё, РїРѕРґСЃРІРµС‚РєР°)
- [x] 3.2 [code] `StudentShell.tsx`: Р›Рљ СЃ Р¤РРћ, В«РџСЂР°РєС‚РёРєР°В»,
      В«Р­РєР·Р°РјРµРЅВ», В«Р’С‹Р№С‚Рё РёР· Р°РєРєР°СѓРЅС‚Р°В»; `App.tsx` вЂ” Р·Р°РјРµРЅР° Р·Р°РіР»СѓС€РєРё
      РЅР° studentLogin/studentShell

## 4. Р­РєСЂР°РЅ С‚РµСЃС‚Р° Рё СЂРµР·СѓР»СЊС‚Р°С‚

- [x] 4.1 [code] `TestScreen.tsx`: РЅРѕРјРµСЂР° РІРѕРїСЂРѕСЃРѕРІ, С‚РµРєСЃС‚,
      РІР°СЂРёР°РЅС‚С‹ AвЂ“D, В«Р”Р°Р»РµРµВ» (disabled РґРѕ РІС‹Р±РѕСЂР°), С‚Р°Р№РјРµСЂ (exam),
      Р¤РРћ, finish completed РїРѕ РїРѕСЃР»РµРґРЅРµРјСѓ РІРѕРїСЂРѕСЃСѓ/С‚Р°Р№РјР°СѓС‚Сѓ
- [x] 4.2 [code] `ResultScreen.tsx`: РІРµСЂРЅС‹С…/РІСЃРµРіРѕ, РѕС†РµРЅРєР°, СЃС‚Р°С‚СѓСЃ,
      РІС‹С…РѕРґ РІ РјРµРЅСЋ; `ChapterSelect.tsx` РґР»СЏ РїСЂР°РєС‚РёРєРё

## 5. РЎС‚Р°СЂС‚ СЌРєР·Р°РјРµРЅР° Рё Р°РЅС‚РёСЃРїРёСЃС‹РІР°РЅРёРµ

- [x] 5.1 [code] РњРѕРґР°Р»РєРё СЃС‚Р°СЂС‚Р°: РіРѕС‚РѕРІРЅРѕСЃС‚СЊ в†’ insufficient
      (В«Р’СЃС‘ СЂР°РІРЅРѕ РїСЂРѕРґРѕР»Р¶РёС‚СЊВ») в†’ СЃС‚Р°СЂС‚; РѕС‚РјРµРЅР° в†’ `exam:discard`;
      fullscreen enter/exit С‚РѕР»СЊРєРѕ РґР»СЏ exam
- [x] 5.2 [code] РђРЅС‚РёСЃРїРёСЃ РІ TestScreen: blur/visibilitychange +
      `onAntiCheatEvent` в†’ `reportViolation`, РјРѕРґР°Р»РєР° N/3,
      Р°РІС‚Рѕ-finish РЅР° 3-Рј; РєРЅРѕРїРєР° РІС‹С…РѕРґР° в†’ confirm в†’ `finish('left')`
      в†’ Р›Рљ (exam) / Р›Рљ (practice)

## 6. РџСЂРѕРІРµСЂРєР°

- [ ] 6.1 [review] Self-review: СЃРѕРѕС‚РІРµС‚СЃС‚РІРёРµ В§4 requirements,
      РЅРµС‚ СѓС‚РµС‡РµРє correctAnswer, СЃС‡С‘С‚С‡РёРє РЅР°СЂСѓС€РµРЅРёР№ per-session,
      practice Р±РµР· С‚Р°Р№РјРµСЂР°/fullscreen/Р·Р°РїРёСЃРё
- [ ] 6.2 [live] `npm start`: РїРѕР»РЅС‹Р№ РїСѓС‚СЊ СЃС‚СѓРґРµРЅС‚ вЂ” РІС…РѕРґ
      (СѓСЃС‚Р°РЅРѕРІРєР° РїР°СЂРѕР»СЏ), Р›Рљ, РїСЂР°РєС‚РёРєР° РїРѕ РіР»Р°РІРµ, СЌРєР·Р°РјРµРЅ СЃ
      РјРѕРґР°Р»РєР°РјРё, СЂРµР·СѓР»СЊС‚Р°С‚ в†’ СЃС‚Р°С‚РёСЃС‚РёРєР° РїСЂРµРїРѕРґР°РІР°С‚РµР»СЏ РІРёРґРёС‚
      РїРѕРїС‹С‚РєСѓ; Р°РЅС‚РёСЃРїРёСЃ вЂ” blur/3 РЅР°СЂСѓС€РµРЅРёСЏ
