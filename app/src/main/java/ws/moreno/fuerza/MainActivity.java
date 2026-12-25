package ws.moreno.fuerza;

import android.app.*;
import android.os.*;
import android.content.*;
import android.net.Uri;
import android.view.*;
import android.webkit.*;
import android.widget.*;
import java.io.*;
import java.nio.charset.StandardCharsets;
import android.util.Base64;

public class MainActivity extends Activity {
    private static final String ORIGIN="https://appassets.androidplatform.net/";
    private WebView web;
    private String pending;
    private static final int EXPORT=41, IMPORT=42;
    private String tr(String es,String en){return "en".equals(getSharedPreferences("fuerza",0).getString("lang","es"))?en:es;}
    private void notice(String t){ Toast.makeText(this,t,Toast.LENGTH_LONG).show(); }
    @Override public void onCreate(Bundle state){
        super.onCreate(state);
        Aviso.channel(this);web=new WebView(this);
        if(Build.VERSION.SDK_INT>=35){
            web.setOnApplyWindowInsetsListener((v,i)->{
                android.graphics.Insets a=i.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
                v.setPadding(a.left,a.top,a.right,a.bottom);return i;
            });
        }
        setContentView(web);
        WebSettings s=web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowContentAccess(false);
        s.setAllowFileAccess(false);
        s.setSupportZoom(true);
        s.setBuiltInZoomControls(true);
        s.setDisplayZoomControls(false);
        web.setWebChromeClient(new WebChromeClient());
        web.setWebViewClient(new WebViewClient(){
            @Override public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request){
                String u=request.getUrl().toString();
                if(u.startsWith(ORIGIN)){
                    String name=u.substring(ORIGIN.length()).split("[?#]",2)[0];
                    if(name.matches("[a-zA-Z0-9_-]+[.](html|js|css|jpg)")||name.equals("vendor/LICENSE")||name.equals("vendor/LICENSE-rig.txt")||name.equals("datos/arm26.osim")){
                        String mime=name.endsWith(".jpg")?"image/jpeg":name.endsWith(".js")?"application/javascript":name.endsWith(".css")?"text/css":name.endsWith(".html")?"text/html":"text/plain";
                        try{return new WebResourceResponse(mime,mime.equals("image/jpeg")?null:"UTF-8",getAssets().open(name));}
                        catch(IOException ignored){}
                    }
                }
                return new WebResourceResponse("text/plain","UTF-8",new ByteArrayInputStream(new byte[0]));
            }
            @Override public boolean shouldOverrideUrlLoading(WebView w,WebResourceRequest r){
                Uri uri=r.getUrl();
                if(uri.toString().startsWith(ORIGIN)||"about:srcdoc".equals(uri.toString())||"about:blank".equals(uri.toString()))return false;
                if(r.isForMainFrame() && ("mailto".equals(uri.getScheme()) ||
                    ("https".equals(uri.getScheme()) && ("www.youtube.com".equals(uri.getHost()) || "www.rtve.es".equals(uri.getHost()) || "creativecommons.org".equals(uri.getHost()) || "github.com".equals(uri.getHost()) || "dbarchive.biosciencedbc.jp".equals(uri.getHost()) || "www.nhs.uk".equals(uri.getHost()) || "doi.org".equals(uri.getHost()) || "www.cdc.gov".equals(uri.getHost()) || "www.mayoclinic.org".equals(uri.getHost()))))){
                    try{startActivity(new Intent(Intent.ACTION_VIEW,uri));}
                    catch(ActivityNotFoundException ex){notice(tr("No se encontró una aplicación compatible.","No compatible app was found."));}
                }
                return true;
            }
        });
        web.addJavascriptInterface(new FilesBridge(),"FuerzaAndroid");
        String lang=getSharedPreferences("fuerza",0).getString("lang","es");
        web.loadUrl(ORIGIN+"index.html"+("en".equals(lang)?"?lang=en":""));
    }
    public final class FilesBridge {
        @JavascriptInterface public void idioma(String lang){
            if("es".equals(lang)||"en".equals(lang))getSharedPreferences("fuerza",0).edit().putString("lang",lang).apply();
        }
        @JavascriptInterface public void programar(long end){
            runOnUiThread(()->{
                if(end>System.currentTimeMillis()+86400000L)return;
                if(!Aviso.plan(MainActivity.this,end))notice(tr("Aviso aproximado. Activa Alarmas y recordatorios para mayor precisión.","Approximate alert. Enable Alarms and reminders for better timing."));
                if(end>0&&!getSystemService(NotificationManager.class).areNotificationsEnabled())notice(tr("Activa las notificaciones para recibir avisos.","Enable notifications to receive alerts."));
            });
        }
        @JavascriptInterface public void completado(){
            runOnUiThread(()->Aviso.notifyEnd(MainActivity.this));
        }
        @JavascriptInterface public void permisos(){
            runOnUiThread(()->{
                if(Build.VERSION.SDK_INT>=33&&checkSelfPermission("android.permission.POST_NOTIFICATIONS")!=0){
                    requestPermissions(new String[]{"android.permission.POST_NOTIFICATIONS"},15);
                    return;
                }
                try{
                    if(!Aviso.exact(MainActivity.this)){
                        startActivity(new Intent(android.provider.Settings.ACTION_REQUEST_SCHEDULE_EXACT_ALARM,Uri.parse("package:"+getPackageName())));
                    }else{
                        startActivity(new Intent(android.provider.Settings.ACTION_CHANNEL_NOTIFICATION_SETTINGS)
                            .putExtra(android.provider.Settings.EXTRA_APP_PACKAGE,getPackageName())
                            .putExtra(android.provider.Settings.EXTRA_CHANNEL_ID,Aviso.CHANNEL));
                    }
                }catch(ActivityNotFoundException e){notice(tr("Revisa los permisos de Fuerza en Ajustes.","Review Fuerza permissions in Settings."));}
            });
        }
        @JavascriptInterface public void audio(){
            runOnUiThread(()->{
                try{startActivity(Intent.makeMainSelectorActivity(Intent.ACTION_MAIN,Intent.CATEGORY_APP_MUSIC));}
                catch(ActivityNotFoundException e){notice(tr("Abre tu reproductor habitual desde el teléfono.","Open your usual player on the phone."));}
            });
        }

        @JavascriptInterface public void exportar(String json){
            runOnUiThread(()->{
                pending=json;
                Intent i=new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE)
                  .setType("application/json").putExtra(Intent.EXTRA_TITLE,"Fuerza-"+System.currentTimeMillis()+".json");
                try{startActivityForResult(i,EXPORT);}catch(ActivityNotFoundException ex){pending=null;notice(tr("No hay selector de documentos.","No document picker is available."));}
            });
        }
        @JavascriptInterface public void importar(){
            runOnUiThread(()->{
                Intent i=new Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType("*/*");
                try{startActivityForResult(i,IMPORT);}catch(ActivityNotFoundException ex){notice(tr("No hay selector de documentos.","No document picker is available."));}
            });
        }
        @JavascriptInterface public void activo(boolean on){runOnUiThread(()->web.setKeepScreenOn(on));}
    }
    @Override protected void onActivityResult(int code,int result,Intent i){
        super.onActivityResult(code,result,i);
        String copy=pending;pending=null;
        if(result!=RESULT_OK || i==null || i.getData()==null)return;
        Uri uri=i.getData();
        if(!"content".equals(uri.getScheme())){notice(tr("Selecciona un documento del teléfono.","Choose a document from the phone."));return;}
        new Thread(()->{
            try{
                if(code==EXPORT){
                    if(copy==null)throw new IOException();
                    try(OutputStream out=getContentResolver().openOutputStream(uri,"wt")){
                        if(out==null)throw new IOException();
                        out.write(copy.getBytes(StandardCharsets.UTF_8));
                    }
                    runOnUiThread(()->notice(tr("Copia guardada","Copy saved")));
                }else if(code==IMPORT){
                    try(InputStream in=getContentResolver().openInputStream(uri);ByteArrayOutputStream out=new ByteArrayOutputStream()){
                        if(in==null)throw new IOException();
                        byte[] buf=new byte[16384];int n;
                        while((n=in.read(buf))!=-1){
                            if(out.size()+n>16*1024*1024)throw new IOException();
                            out.write(buf,0,n);
                        }
                        String enc=Base64.encodeToString(out.toByteArray(),Base64.NO_WRAP);
                        runOnUiThread(()->web.evaluateJavascript("importarDatos('"+enc+"')",null));
                    }
                }
            }catch(Exception e){runOnUiThread(()->notice(tr("No se pudo completar la operación. Revisa el archivo y vuelve a intentarlo.","The operation failed. Check the file and try again.")));}
        }).start();
    }
    @Override public void onBackPressed(){
        if(!(ORIGIN+"index.html").equals(web.getUrl())&&web.canGoBack()){web.goBack();return;}
        web.evaluateJavascript("volverFuerza()",r->{if("false".equals(r))moveTaskToBack(true);});
    }
    @Override protected void onDestroy(){web.destroy();super.onDestroy();}
}
