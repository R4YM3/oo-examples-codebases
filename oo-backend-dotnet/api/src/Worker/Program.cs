using System;
using System.Threading;

while (true)
{
    Console.WriteLine($"[worker] dotnet processed job at {DateTime.UtcNow:O}");
    Thread.Sleep(TimeSpan.FromSeconds(6));
}
