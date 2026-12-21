#!/usr/bin/env python3
"""Run after `npx cap add android`: permissions, foreground service, and alarm/notification sounds."""
import re, shutil, pathlib
root = pathlib.Path('android/app/src/main'); mf = root / 'AndroidManifest.xml'; s = mf.read_text()
perms = ['POST_NOTIFICATIONS', 'SCHEDULE_EXACT_ALARM', 'USE_EXACT_ALARM', 'RECEIVE_BOOT_COMPLETED', 'WAKE_LOCK', 'VIBRATE', 'USE_FULL_SCREEN_INTENT',
         'FOREGROUND_SERVICE', 'FOREGROUND_SERVICE_DATA_SYNC', 'REQUEST_IGNORE_BATTERY_OPTIMIZATIONS']
add = ''.join('    <uses-permission android:name="android.permission.%s" />\n' % p for p in perms if 'android.permission.%s"' % p not in s)
s = s.replace('</manifest>', add + '</manifest>')
svc = '        <service android:name="io.capawesome.capacitorjs.plugins.foregroundservice.AndroidForegroundService" android:foregroundServiceType="dataSync" android:exported="false" />\n'
if 'AndroidForegroundService' not in s: s = s.replace('</application>', svc + '    </application>')
mf.write_text(s)
raw = root / 'res' / 'raw'; raw.mkdir(parents=True, exist_ok=True)
for f in pathlib.Path('resources/sounds').glob('*.wav'): shutil.copy(f, raw / f.name)
print('patched', mf)
