var app = WebApplication.CreateBuilder(args).Build();

app.MapGet("/api/health", () => Results.Ok(new { service = "dotnet-api", status = "ok" }));

app.Run("http://localhost:5100");
