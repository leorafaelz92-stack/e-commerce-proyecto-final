using System.Diagnostics;
using Microsoft.AspNetCore.Mvc;
using E_Commerce.Models;

namespace E_Commerce.Controllers;

public class HomeController : Controller
{
    private readonly ILogger<HomeController> _logger;

    public HomeController(ILogger<HomeController> logger)
    {
        _logger = logger;
    }
    // Esto le da permiso a la URL "/Home/Contacto" de existir
    public IActionResult Contacto()
    {
        return View(); // Esto busca y muestra el archivo "Contacto.cshtml"
    }

    public IActionResult Productos(string search = "")
    {
        // TODO: Reemplazar con datos de la base de datos
        // Datos de ejemplo para desarrollo
        var productos = new List<Product>
        {
            new Product { Id = 1, Name = "Auriculares Inalámbricos", Description = "Experiencia de sonido premium con diseño moderno.", Price = 399, Rating = 5.0, ImageUrl = "/images/product1.jpg" },
            new Product { Id = 2, Name = "Monitor 4K Ultra", Description = "Pantalla de alta resolución para profesionales.", Price = 899, Rating = 4.8, ImageUrl = "/images/product2.jpg" },
            new Product { Id = 3, Name = "Teclado Mecánico RGB", Description = "Teclado gaming con switches mecánicos.", Price = 199, Rating = 4.7, ImageUrl = "/images/product3.jpg" },
            new Product { Id = 4, Name = "Ratón Inalámbrico", Description = "Ratón preciso con batería de larga duración.", Price = 79, Rating = 4.5, ImageUrl = "/images/product4.jpg" },
            new Product { Id = 5, Name = "Webcam 1080p", Description = "Cámara web profesional para streaming.", Price = 129, Rating = 4.6, ImageUrl = "/images/product5.jpg" },
            new Product { Id = 6, Name = "Micrófono USB", Description = "Micrófono de condensador para podcasts.", Price = 159, Rating = 4.9, ImageUrl = "/images/product6.jpg" },
            new Product { Id = 7, Name = "Laptop Gaming", Description = "Portátil de alto rendimiento para juegos.", Price = 1299, Rating = 4.8, ImageUrl = "/images/product7.jpg" },
            new Product { Id = 8, Name = "Mochila Tech", Description = "Mochila resistente con múltiples compartimentos.", Price = 89, Rating = 4.4, ImageUrl = "/images/product8.jpg" }
        };

        // Filtrar por búsqueda
        if (!string.IsNullOrEmpty(search))
        {
            productos = productos
                .Where(p => (p.Name ?? "").Contains(search, StringComparison.OrdinalIgnoreCase) ||
                           (p.Description ?? "").Contains(search, StringComparison.OrdinalIgnoreCase))
                .ToList();
        }

        return View(productos);
    }

    public IActionResult Index()
    {
        return View();
    }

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
