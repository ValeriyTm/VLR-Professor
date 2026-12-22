; VLR Professor — пользовательские страницы NSIS-мастера.
; Подключается electron-builder'ом в общий заголовок скрипта — до MUI2.nsh,
; поэтому весь код, использующий MUI/nsDialogs-макросы, определяется
; внутри custom*-макросов (они разворачиваются после подключения MUI2).

; Удаляет только файлы данных приложения (БД и изображения),
; не трогая сам каталог. .env удаляется тоже — на случай,
; если файл остался от старых версий приложения.
!macro VLR_DeleteUserData
  Delete "$APPDATA\VLR Professor\vlr-professor.db"
  Delete "$APPDATA\VLR Professor\vlr-professor.db-wal"
  Delete "$APPDATA\VLR Professor\vlr-professor.db-shm"
  Delete "$APPDATA\VLR Professor\vlr-professor.db-journal"
  Delete "$APPDATA\VLR Professor\.env"
  RMDir /r "$APPDATA\VLR Professor\images"
!macroend

Var VLR_Lang

; Определяет язык пользовательских страниц: 'en' для en-* локалей
; Windows (LCID заканчивается на «09»: 0409 en-US, 0809 en-GB, …),
; иначе 'ru'. Вызывается в .onInit (customInit) и перед deinstall-страницей.
!macro VLR_DetectLang
  StrCpy $VLR_Lang "ru"
  ReadRegStr $R0 HKCU "Control Panel\International" "Locale"
  StrLen $R1 $R0
  IntOp $R1 $R1 - 2
  ${If} $R1 >= 0
    StrCpy $R2 $R0 2 $R1
    ${If} $R2 == "09"
      StrCpy $VLR_Lang "en"
    ${EndIf}
  ${EndIf}
!macroend

; Вызывается из .onInit установщика (хук installer.nsi).
!macro customInit
  !insertmacro VLR_DetectLang
!macroend

!ifndef BUILD_UNINSTALLER
  Var VLR_WipeData
  Var VLR_ShortcutData
  Var VLR_WipeCheckbox
  Var VLR_ShortcutCheckbox

  ; ---------- Установка: страница «Настройка установки» ----------

  !macro customPageAfterChangeDir
    !insertmacro MUI_PAGE_INIT

    Function vlrWipePagePre
      ${If} $VLR_Lang == "en"
        !insertmacro MUI_HEADER_TEXT "Installation setup" "Additional options"
      ${Else}
        !insertmacro MUI_HEADER_TEXT "Настройка установки" "Дополнительные параметры"
      ${EndIf}

      nsDialogs::Create 1018
      Pop $R0
      ${If} $R0 == error
        Abort
      ${EndIf}

      ${If} $VLR_Lang == "en"
        ${NSD_CreateLabel} 0 0 100% 36u "Select additional installation options."
        Pop $R1

        ${NSD_CreateCheckbox} 0 44u 100% 12u "Create a desktop shortcut"
        Pop $VLR_ShortcutCheckbox
        SendMessage $VLR_ShortcutCheckbox ${BM_SETCHECK} ${BST_CHECKED} 0

        ${NSD_CreateCheckbox} 0 62u 100% 12u "Delete data from previous installation (database, results, images)"
        Pop $VLR_WipeCheckbox
        SendMessage $VLR_WipeCheckbox ${BM_SETCHECK} ${BST_UNCHECKED} 0

        ${NSD_CreateLabel} 0 82u 100% 40u "If you delete the data, you will need to set the teacher password again on first launch."
        Pop $R2
      ${Else}
        ${NSD_CreateLabel} 0 0 100% 36u "Выберите дополнительные параметры установки."
        Pop $R1

        ${NSD_CreateCheckbox} 0 44u 100% 12u "Создать ярлык на рабочем столе"
        Pop $VLR_ShortcutCheckbox
        SendMessage $VLR_ShortcutCheckbox ${BM_SETCHECK} ${BST_CHECKED} 0

        ${NSD_CreateCheckbox} 0 62u 100% 12u "Удалить данные предыдущей установки (база, результаты, изображения)"
        Pop $VLR_WipeCheckbox
        SendMessage $VLR_WipeCheckbox ${BM_SETCHECK} ${BST_UNCHECKED} 0

        ${NSD_CreateLabel} 0 82u 100% 40u "При удалении данных при первом запуске потребуется заново задать пароль преподавателя."
        Pop $R2
      ${EndIf}

      !insertmacro MUI_PAGE_FUNCTION_CUSTOM SHOW
      nsDialogs::Show
    FunctionEnd

    Function vlrWipePageLeave
      SendMessage $VLR_WipeCheckbox ${BM_GETCHECK} 0 0 $VLR_WipeData
      ${If} $VLR_WipeData == ${BST_CHECKED}
        StrCpy $VLR_WipeData 1
      ${Else}
        StrCpy $VLR_WipeData 0
      ${EndIf}
      SendMessage $VLR_ShortcutCheckbox ${BM_GETCHECK} 0 0 $VLR_ShortcutData
      ${If} $VLR_ShortcutData == ${BST_CHECKED}
        StrCpy $VLR_ShortcutData 1
      ${Else}
        StrCpy $VLR_ShortcutData 0
      ${EndIf}
      !insertmacro MUI_PAGE_FUNCTION_CUSTOM LEAVE
    FunctionEnd

    PageEx custom
      PageCallbacks vlrWipePagePre vlrWipePageLeave
      Caption " "
    PageExEnd
  !macroend

  !macro customInstall
    ${If} $VLR_ShortcutData == 1
      CreateShortCut "$DESKTOP\VLR Professor.lnk" "$INSTDIR\VLR Professor.exe" "" "$INSTDIR\VLR Professor.exe" 0
    ${EndIf}
    ${If} $VLR_WipeData == 1
      !insertmacro VLR_DeleteUserData
    ${EndIf}
  !macroend
!else
  Var VLR_UnWipeData
  Var VLR_UnWipeCheckbox

  ; ---------- Деинсталлятор: страница «Данные приложения» ----------

  !macro customUninstallPage
    !insertmacro MUI_PAGE_INIT

    Function un.vlrUnWipePagePre
      !insertmacro VLR_DetectLang
      ${If} $VLR_Lang == "en"
        !insertmacro MUI_HEADER_TEXT "Application data" "What to do with VLR Professor data"
      ${Else}
        !insertmacro MUI_HEADER_TEXT "Данные приложения" "Что сделать с данными VLR Professor"
      ${EndIf}

      nsDialogs::Create 1018
      Pop $R0
      ${If} $R0 == error
        Abort
      ${EndIf}

      ${If} $VLR_Lang == "en"
        ${NSD_CreateLabel} 0 0 100% 42u "The application will be uninstalled. Data (question bank, students, test results and images) is stored separately in your user profile.$\r$\n$\r$\nIf you check the option below, this data will also be permanently deleted."
        Pop $R1

        ${NSD_CreateCheckbox} 0 56u 100% 12u "Delete application data"
        Pop $VLR_UnWipeCheckbox
        SendMessage $VLR_UnWipeCheckbox ${BM_SETCHECK} ${BST_UNCHECKED} 0
      ${Else}
        ${NSD_CreateLabel} 0 0 100% 42u "Приложение будет удалено. Данные (база вопросов, студентов, результаты тестов и изображения) хранятся отдельно в профиле пользователя.$\r$\n$\r$\nЕсли отметить опцию ниже, эти данные также будут удалены безвозвратно."
        Pop $R1

        ${NSD_CreateCheckbox} 0 56u 100% 12u "Удалить данные приложения"
        Pop $VLR_UnWipeCheckbox
        SendMessage $VLR_UnWipeCheckbox ${BM_SETCHECK} ${BST_UNCHECKED} 0
      ${EndIf}

      !insertmacro MUI_PAGE_FUNCTION_CUSTOM SHOW
      nsDialogs::Show
    FunctionEnd

    Function un.vlrUnWipePageLeave
      SendMessage $VLR_UnWipeCheckbox ${BM_GETCHECK} 0 0 $VLR_UnWipeData
      ${If} $VLR_UnWipeData == ${BST_CHECKED}
        !insertmacro VLR_DeleteUserData
      ${EndIf}
      !insertmacro MUI_PAGE_FUNCTION_CUSTOM LEAVE
    FunctionEnd

    UninstPage custom un.vlrUnWipePagePre un.vlrUnWipePageLeave
  !macroend

  ; Удаляем ярлык, который мог быть создан нашей страницей настройки.
  !macro customUnInstall
    Delete "$DESKTOP\VLR Professor.lnk"
  !macroend
!endif
