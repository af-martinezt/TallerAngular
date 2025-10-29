import { Component, OnInit } from '@angular/core';
import { Serie } from '../../models/serie.model';
import { SeriesService } from '../../services/series.service';

@Component({
  selector: 'app-series-list',
  templateUrl: './series-list.component.html',
  styleUrls: ['./series-list.component.css']
})
export class SeriesListComponent implements OnInit {
  series: Serie[] = [];
  seasonsAverage = 0;

  constructor(private seriesSvc: SeriesService) {}

  ngOnInit(): void {
    this.seriesSvc.getSeries().subscribe({
      next: data => {
        this.series = data;
        const total = this.series.reduce((acc, s) => acc + s.seasons, 0);
        this.seasonsAverage = Math.round(total / (this.series.length || 1));
      },
      error: err => console.error('Error loading series', err)
    });
  }
}
