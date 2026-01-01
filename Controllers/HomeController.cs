using Microsoft.AspNetCore.Mvc;
using sujal_portfolio.Models;
using System.Diagnostics;

namespace sujal_portfolio.Controllers
{
    public class HomeController : Controller
    {
        private readonly ILogger<HomeController> _logger;

        public HomeController(ILogger<HomeController> logger)
        {
            _logger = logger;
        }

        // Landing page
        public IActionResult Index()
        {
            return View();
        }

        // Projects page
        public IActionResult Projects()
        {
            return View();
        }

        // Experience page
        public IActionResult Experience()
        {
            return View();
        }

        // Open Source page
        public IActionResult OpenSource()
        {
            return View();
        }

        // Skills page
        public IActionResult Skills()
        {
            return View();
        }

        // Achievements page
        public IActionResult Achievements()
        {
            return View();
        }

        // Contact page
        public IActionResult Contact()
        {
            return View();
        }

        // Privacy page
        public IActionResult Privacy()
        {
            return View();
        }

        [ResponseCache(Duration = 0, Location = ResponseCacheLocation.None, NoStore = true)]
        public IActionResult Error()
        {
            return View(new ErrorViewModel { RequestId = Activity.Current?.Id ?? HttpContext.TraceIdentifier });
        }
    }
}
