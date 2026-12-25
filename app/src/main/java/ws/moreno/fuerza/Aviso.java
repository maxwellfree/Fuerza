package ws.moreno.fuerza;
import android.app.*;
import android.content.*;
import android.os.*;
public final class Aviso extends BroadcastReceiver {
    static final String CHANNEL="etapas15";
    static boolean exact(Context c){
        return Build.VERSION.SDK_INT<31 || c.getSystemService(AlarmManager.class).canScheduleExactAlarms();
    }
    static void channel(Context c){
        String lang=c.getSharedPreferences("fuerza",0).getString("lang","es");
        NotificationChannel ch=new NotificationChannel(CHANNEL,"en".equals(lang)?"Stage complete":"Final de etapa",NotificationManager.IMPORTANCE_HIGH);
        ch.enableVibration(true);
        ch.setVibrationPattern(new long[]{0,250,140,300});
        c.getSystemService(NotificationManager.class).createNotificationChannel(ch);
    }
    static boolean plan(Context c,long end){
        AlarmManager am=c.getSystemService(AlarmManager.class);
        PendingIntent pi=PendingIntent.getBroadcast(c,15,new Intent(c,Aviso.class),PendingIntent.FLAG_UPDATE_CURRENT|PendingIntent.FLAG_IMMUTABLE);
        am.cancel(pi);
        c.getSharedPreferences("timer",0).edit().putLong("end",end).apply();
        if(end<=0)return true;
        c.getSystemService(NotificationManager.class).cancel(15);
        long when=SystemClock.elapsedRealtime()+Math.max(1,end-System.currentTimeMillis());
        if(exact(c)){
            try{am.setExactAndAllowWhileIdle(AlarmManager.ELAPSED_REALTIME_WAKEUP,when,pi);return true;}
            catch(SecurityException ignored){}
        }
        am.setAndAllowWhileIdle(AlarmManager.ELAPSED_REALTIME_WAKEUP,when,pi);
        return false;
    }
    @Override public void onReceive(Context c,Intent intent){
        long end=c.getSharedPreferences("timer",0).getLong("end",0);
        if(end<=0||end>System.currentTimeMillis()+1000)return;
        notifyEnd(c);
    }
    static void notifyEnd(Context c){
        PendingIntent open=PendingIntent.getActivity(c,16,new Intent(c,MainActivity.class).addFlags(Intent.FLAG_ACTIVITY_CLEAR_TOP|Intent.FLAG_ACTIVITY_SINGLE_TOP),PendingIntent.FLAG_IMMUTABLE);
        boolean en="en".equals(c.getSharedPreferences("fuerza",0).getString("lang","es"));
        Notification n=new Notification.Builder(c,CHANNEL).setSmallIcon(android.R.drawable.ic_lock_idle_alarm)
            .setContentTitle(en?"Fuerza · Time is up":"Fuerza · Tiempo cumplido").setContentText(en?"Open the trainer to review the next step.":"Abre el entrenador para revisar el siguiente paso.")
            .setContentIntent(open).setAutoCancel(true).setOnlyAlertOnce(true).build();
        try{c.getSystemService(NotificationManager.class).notify(15,n);}catch(SecurityException ignored){}
    }
}
