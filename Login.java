package TVNZ;  // Match your package structure

import io.github.bonigarcia.wdm.WebDriverManager;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.chrome.ChromeOptions;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;
import org.testng.annotations.AfterMethod;
import org.testng.annotations.BeforeMethod;
import org.testng.annotations.Test;

import java.time.Duration;

public class Login {

    WebDriver driver;  // Removed @WebDriver annotation - it's not needed

    @BeforeMethod
    public void setup() {
        System.out.println("Starting Browser...");

        // Setup WebDriver Manager (automatically handles ChromeDriver)
        driver= new ChromeDriver();

        driver.manage().window().maximize();
        // IMPLICIT WAIT - Applied globally to all findElement calls
        driver.manage().timeouts().implicitlyWait(Duration.ofSeconds(10));
    }

    @Test
    public void openPage() throws Exception{
        driver.get("https://tvnz-web-ui-cdn.edge-stag.tvnz.co.nz/");
        System.out.println("Page Title: " + driver.getTitle());

        driver.findElement(By.xpath("//div[text()=' Login ']")).click();
        driver.findElement(By.xpath("//input[@type='email']")).sendKeys("tvnz@mailsac.com");
        driver.findElement(By.xpath("//button[text()='CONTINUE']")).click();

        WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(20));

        wait.until(ExpectedConditions.visibilityOfElementLocated(By.id("otp0")));

        String otp = MailsacUtil.getOTP();

        System.out.println("OTP = " + otp);

        for (int i = 0; i < otp.length(); i++) {

            driver.findElement(By.id("otp" + i))
                    .sendKeys(String.valueOf(otp.charAt(i)));
        }

        // Better to use WebDriverWait instead of Thread.sleep
        try {
            Thread.sleep(5000);
        } catch (InterruptedException e) {
            e.printStackTrace();
        }

    }
//    @AfterMethod
//    public void tearDown() {
//        if (driver != null) {
//            driver.quit();
//            System.out.println("Browser closed.");
//        }
//    }
}