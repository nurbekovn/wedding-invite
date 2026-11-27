/**
 * Google Apps Script — принимает POST от index.html и дописывает строку
 * в активный лист таблицы: [timestamp, имя гостя, ответ].
 *
 * Установка (см. подробности в CONTEXT.md):
 * 1. Создайте Google Таблицу.
 * 2. Extensions → Apps Script.
 * 3. Вставьте этот код целиком, сохраните.
 * 4. Deploy → New deployment → тип "Web app".
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 5. Скопируйте выданный URL и вставьте в index.html вместо {{GOOGLE_SCRIPT_URL}}.
 */

function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

  var data = {};
  try {
    data = JSON.parse(e.postData.contents);
  } catch (err) {
    data = e.parameter || {};
  }

  sheet.appendRow([
    new Date(),
    data.guestName || "",
    data.attendance || ""
  ]);

  return ContentService
    .createTextOutput(JSON.stringify({ status: "ok" }))
    .setMimeType(ContentService.MimeType.JSON);
}
