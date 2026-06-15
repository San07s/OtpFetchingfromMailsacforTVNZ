package TVNZ;

import java.io.BufferedReader;
import java.io.InputStreamReader;

public class MailsacUtil {

    public static String getOTP() {

        String line;
        String otp = "";

        try {

            Process process =
                    Runtime.getRuntime().exec("node getOtp.js");

            BufferedReader reader =
                    new BufferedReader(
                            new InputStreamReader(
                                    process.getInputStream()));

            while ((line = reader.readLine()) != null) {
                otp = line; // Keep updating, last line will be OTP
            }

            process.waitFor();

        } catch (Exception e) {
            e.printStackTrace();
        }

        return otp.trim();
    }
}