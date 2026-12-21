# DOORA native app (Capacitor 9) - Android + iPhone, background alarms and sound
Runs DOORA inside a WebView and hands alarms/notifications to the phone's own scheduler.

## 20 sounds
- Alarms: pick any of 20 sounds per alarm. In the native app each one is a 24-second loud wake-up version (starts softer, gets louder), made automatically by the build from `scripts/make-sounds.py` (files `alarm_01..20.wav`).
- Notifications (study timer, AI lesson ready, AI error): pick a sound per event in Alarms > Notification sounds, `notif_01..20.wav` (short), or Silent.
- To change a sound, edit the table in `scripts/make-sounds.py` (and `DOORA_ALARM_TONES` in index.html), push to GitHub: the build regenerates them.

## Android APK (no computer needed)
1. Upload this whole folder to a new GitHub repository (keep the .github folder).
2. Actions > "Build DOORA APK" > Run workflow. Download artifact `DOORA-apk`, install it.
3. Open DOORA once and allow: Notifications, Alarms & reminders (exact alarms), and "Unrestricted" battery.

## iPhone 8 (iOS 16)
1. Actions > "Build DOORA iPhone IPA" > Run workflow (it runs on a free GitHub Mac). Download artifact `DOORA-ipa`.
2. The IPA is NOT signed. Install it from a computer with Sideloadly or AltStore using a free Apple ID (must be renewed every 7 days), or sign it with a paid Apple Developer account.
3. Open DOORA, allow Notifications. In Settings > Notifications > DOORA turn on Sounds, and allow Time Sensitive.
- iOS has no true alarm API: an alarm plays its 24-second sound once as a notification. It does not repeat until stopped, and silent switch / Focus mutes it.
- No-install option on iPhone: open the site in Safari > Share > Add to Home Screen (iOS 16.4+). Alarms then work only while DOORA is open; use the Calendar export in the Alarms tab for closed-app alerts.

## Android: what works in the background
- Alarms use AlarmManager with allowWhileIdle (rings in Doze, locked screen, app closed) and survive a restart.
- Lesson finished / error / timer: native notification with your chosen sound.
- Lesson generation: a foreground service keeps the app alive while Gemini writes lessons.

## Limits
- Sound plays on the notification volume. Silent mode or Do Not Disturb mutes it: allow DOORA in Do Not Disturb exceptions.
- Alarm time uses the phone's clock/time zone (set it to Ethiopia time, EAT).
- Tecno, Infinix, Itel, Xiaomi, Oppo: also turn Auto-start ON and lock DOORA in recent apps.
- Not tested on a real device here. Use Test Sound in Alarms or `DooraNativeBg.testAlarm()`.
