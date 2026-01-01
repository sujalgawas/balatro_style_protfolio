using Microsoft.AspNetCore.Mvc;
using sujal_portfolio.Data;
using sujal_portfolio.Models;

namespace sujal_portfolio.Controllers
{
    public class ContactController : Controller
    {
        private readonly ApplicationDbContext _context;

        public ContactController(ApplicationDbContext context)
        {
            _context = context;
        }

        [HttpPost]
        // 1. Added [FromBody] so it reads the JSON from the request body
        // 2. Added [IgnoreAntiforgeryToken] to allow the AJAX call without a CSRF token
        [IgnoreAntiforgeryToken]
        public async Task<IActionResult> Submit([FromBody] ContactFormModel model)
        {
            if (ModelState.IsValid)
            {
                model.SubmittedAt = DateTime.Now;
                _context.ContactForms.Add(model);
                await _context.SaveChangesAsync();
                return Json(new { success = true });
            }

            // Helpful for debugging: returns why the model is invalid
            var errors = ModelState.Values.SelectMany(v => v.Errors).Select(e => e.ErrorMessage);
            return Json(new { success = false, message = "Invalid data", details = errors });
        }
    }
}