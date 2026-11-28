from pathlib import Path
m=Path('android/app/src/main/AndroidManifest.xml')
s=m.read_text()
if 'FocusAccessibilityService' not in s:
    s=s.replace('</application>', '''<service android:name=".FocusAccessibilityService" android:permission="android.permission.BIND_ACCESSIBILITY_SERVICE" android:exported="true" android:label="Transformation Focus Mode">
<intent-filter><action android:name="android.accessibilityservice.AccessibilityService"/></intent-filter>
<meta-data android:name="android.accessibilityservice" android:resource="@xml/focus_accessibility_config"/>
</service></application>''')
m.write_text(s)
base=Path('android/app/src/main')
java=base/'java/com/rohit/transformation'
java.mkdir(parents=True,exist_ok=True)
(java/'FocusAccessibilityService.java').write_text("""package com.rohit.transformation;
import android.accessibilityservice.AccessibilityService;
import android.view.accessibility.AccessibilityEvent;
import java.util.Calendar;
import java.util.Arrays;
import java.util.HashSet;
import java.util.Set;
public class FocusAccessibilityService extends AccessibilityService {
 private static final Set<String> ALLOWED=new HashSet<>(Arrays.asList(
 "com.google.android.youtube","com.rohit.transformation","com.android.systemui",
 "com.android.settings","com.android.permissioncontroller","com.google.android.permissioncontroller",
 "com.android.phone","com.android.dialer","com.google.android.dialer","com.android.launcher3",
 "com.sec.android.app.launcher","com.google.android.apps.nexuslauncher"));
 private boolean workTime(){
  Calendar c=Calendar.getInstance(); int m=c.get(Calendar.HOUR_OF_DAY)*60+c.get(Calendar.MINUTE);
  return (m>=435&&m<555)||(m>=570&&m<630)||(m>=660&&m<780)||
         (m>=855&&m<975)||(m>=990&&m<1050)||(m>=1110&&m<1170)||(m>=1170&&m<1230);
 }
 public void onAccessibilityEvent(AccessibilityEvent e){
  if(e==null||e.getPackageName()==null||!workTime())return;
  String p=e.getPackageName().toString();
  if(!ALLOWED.contains(p)&&(e.getEventType()==AccessibilityEvent.TYPE_WINDOW_STATE_CHANGED||
     e.getEventType()==AccessibilityEvent.TYPE_WINDOWS_CHANGED))performGlobalAction(GLOBAL_ACTION_HOME);
 }
 public void onInterrupt(){}
}""")
res=base/'res/xml'; res.mkdir(parents=True,exist_ok=True)
(res/'focus_accessibility_config.xml').write_text("""<?xml version="1.0" encoding="utf-8"?>
<accessibility-service xmlns:android="http://schemas.android.com/apk/res/android"
 android:accessibilityEventTypes="typeWindowStateChanged|typeWindowsChanged"
 android:accessibilityFeedbackType="feedbackGeneric" android:notificationTimeout="100"
 android:canRetrieveWindowContent="false" android:description="@string/focus_service_description"/>""")
strings=base/'res/values/strings.xml'
if strings.exists():
 t=strings.read_text()
 if 'focus_service_description' not in t:t=t.replace('</resources>','<string name="focus_service_description">Focus mode returns to Home from distracting apps during scheduled work hours. YouTube and essential system apps are allowed.</string></resources>')
 strings.write_text(t)
else:
 strings.write_text('<resources><string name="focus_service_description">Focus mode returns to Home from distracting apps during scheduled work hours. YouTube and essential system apps are allowed.</string></resources>')
