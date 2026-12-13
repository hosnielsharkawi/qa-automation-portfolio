using OpenQA.Selenium;
using OpenQA.Selenium.Support.UI;

namespace SauceDemo.Selenium.Pages;

public class LoginPage
{
    private readonly IWebDriver _driver;
    private readonly WebDriverWait _wait;

    private static readonly By Username = By.CssSelector("[data-test='username']");
    private static readonly By Password = By.CssSelector("[data-test='password']");
    private static readonly By LoginButton = By.CssSelector("[data-test='login-button']");
    private static readonly By Error = By.CssSelector("[data-test='error']");
    private static readonly By Title = By.CssSelector("[data-test='title']");

    public LoginPage(IWebDriver driver)
    {
        _driver = driver;
        _wait = new WebDriverWait(driver, TimeSpan.FromSeconds(10));
    }

    public void Open() => _driver.Navigate().GoToUrl("https://www.saucedemo.com/");

    public void Login(string username, string password)
    {
        _driver.FindElement(Username).SendKeys(username);
        _driver.FindElement(Password).SendKeys(password);
        _driver.FindElement(LoginButton).Click();
    }

    public string ErrorText() => _wait.Until(d => d.FindElement(Error)).Text;

    public string PageTitle() => _wait.Until(d => d.FindElement(Title)).Text;
}
