using OpenQA.Selenium;
using OpenQA.Selenium.Chrome;
using SauceDemo.Selenium.Pages;

namespace SauceDemo.Selenium.Tests;

// The same login checks as the Playwright suite, written in Selenium to compare the two tools.
[TestFixture]
[Parallelizable(ParallelScope.Children)]
[FixtureLifeCycle(LifeCycle.InstancePerTestCase)]
public class LoginTests
{
    // Public demo accounts. Sauce Demo prints these on its own login page.
    private const string Password = "secret_sauce";

    private IWebDriver _driver = null!;
    private LoginPage _loginPage = null!;

    [SetUp]
    public void SetUp()
    {
        var options = new ChromeOptions();
        options.AddArgument("--headless=new");
        options.AddArgument("--window-size=1280,800");
        _driver = new ChromeDriver(options);
        _loginPage = new LoginPage(_driver);
        _loginPage.Open();
    }

    [TearDown]
    public void TearDown()
    {
        _driver.Quit();
        _driver.Dispose();
    }

    [Test]
    public void StandardUser_CanLogIn()
    {
        _loginPage.Login("standard_user", Password);

        Assert.That(_driver.Url, Does.Contain("inventory.html"));
        Assert.That(_loginPage.PageTitle(), Is.EqualTo("Products"));
    }

    [Test]
    public void WrongPassword_ShowsError()
    {
        _loginPage.Login("standard_user", "wrong_password");

        Assert.That(_loginPage.ErrorText(), Does.Contain("Username and password do not match"));
    }

    [Test]
    public void LockedOutUser_CannotLogIn()
    {
        _loginPage.Login("locked_out_user", Password);

        Assert.That(_loginPage.ErrorText(), Does.Contain("Sorry, this user has been locked out"));
    }

    [TestCase("", Password, "Username is required")]
    [TestCase("standard_user", "", "Password is required")]
    public void EmptyField_ShowsRequiredMessage(string username, string password, string expected)
    {
        _loginPage.Login(username, password);

        Assert.That(_loginPage.ErrorText(), Does.Contain(expected));
    }
}
