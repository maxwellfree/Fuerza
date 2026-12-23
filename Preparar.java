import java.nio.file.*;
import java.net.*;
import java.io.*;
import java.security.*;
import java.math.BigInteger;
class Preparar {
 public static void main(String[] args) throws Exception {
  int j=Runtime.version().feature();
  if(j<17 || j>22)throw new IOException("Usa JDK 17 o 21 para compilar.");
  Path p=Paths.get("gradle/wrapper/gradle-wrapper.jar");
  byte[] bytes;
  if(Files.exists(p))bytes=Files.readAllBytes(p);
  else{
   System.out.println("Descargando el iniciador oficial de Gradle 8.11.1...");
   URLConnection c=new URL("https://raw.githubusercontent.com/gradle/gradle/v8.11.1/gradle/wrapper/gradle-wrapper.jar").openConnection();
   c.setConnectTimeout(20000);c.setReadTimeout(60000);
   try(InputStream s=c.getInputStream()){bytes=s.readAllBytes();}
  }
  String sha=String.format("%064x",new BigInteger(1,MessageDigest.getInstance("SHA-256").digest(bytes)));
  if(!sha.equals("2db75c40782f5e8ba1fc278a5574bab070adccb2d21ca5a6e5ed840888448046"))
   throw new IOException("El iniciador no coincide con la suma oficial de Gradle 8.11.1.");
  if(!Files.exists(p))Files.write(p,bytes);
  System.out.println("Gradle verificado.");
 }
}
