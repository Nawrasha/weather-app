import { ChangeDetectorRef, Component } from '@angular/core';
import { WeatherService } from '../../services/weather.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-weather',
  standalone: true,   
  imports: [CommonModule, FormsModule],
  templateUrl: './weather.html',
  styleUrl: './weather.css',
})

export class Weather {

  city!: string;
  weather: any;

  constructor(private weatherService: WeatherService,
    private cdf: ChangeDetectorRef
  ) {}
 

  searchWeather() {
    if (!this.city) return;
    this.weatherService.getWeather(this.city).subscribe({
      next: (res) => {
        this.weather = res

        this.cdf.detectChanges()
      },
      error: () => alert("City not found!")
    });
  }

  formatDate(timestamp: number): string {
  const date = new Date(timestamp * 1000);
  const options: Intl.DateTimeFormatOptions = {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  };
  return date.toLocaleDateString('en-US', options);
  }

  formatTime(timestamp: number): string {
    const date = new Date(timestamp * 1000);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }


}
