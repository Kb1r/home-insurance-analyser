import { Component, OnInit, ElementRef, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService, Dashboard } from '../../services/api.service';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './dashboard.component.html'
})
export class DashboardComponent implements OnInit, AfterViewInit {
  @ViewChild('barChart') barChartRef!: ElementRef;
  @ViewChild('gapChart') gapChartRef!: ElementRef;

  Math = Math;  // ← ADDED: exposes Math to the template

  dashboard: Dashboard | null = null;
  coverageInput: number = 0;
  loading = true;
  barChart: any;
  gapChart: any;

  constructor(private api: ApiService) {}

  ngOnInit() { this.loadDashboard(); }

  ngAfterViewInit() {}

  loadDashboard() {
    this.loading = true;
    this.api.getDashboard().subscribe({
      next: (data) => {
        this.dashboard = data;
        this.coverageInput = data.coverage_limit;
        this.loading = false;
        setTimeout(() => this.renderCharts(), 100);
      },
      error: () => { this.loading = false; }
    });
  }

  savePolicy() {
    this.api.setPolicy(this.coverageInput).subscribe(() => this.loadDashboard());
  }

  renderCharts() {
    if (!this.dashboard) return;

    if (this.barChart) this.barChart.destroy();
    if (this.gapChart) this.gapChart.destroy();

    const ctx1 = this.barChartRef?.nativeElement;
    if (ctx1) {
      this.barChart = new Chart(ctx1, {
        type: 'bar',
        data: {
          labels: this.dashboard.rooms.map(r => r.name),
          datasets: [{
            label: 'Contents Value (£)',
            data: this.dashboard.rooms.map(r => r.total_value),
            backgroundColor: 'rgba(99, 102, 241, 0.8)',
            borderRadius: 6
          }]
        },
        options: { responsive: true, plugins: { legend: { display: false } } }
      });
    }

    const ctx2 = this.gapChartRef?.nativeElement;
    if (ctx2) {
      const total = this.dashboard.total_contents_value;
      const coverage = this.dashboard.coverage_limit;
      const isUnder = total > coverage;
      this.gapChart = new Chart(ctx2, {
        type: 'doughnut',
        data: {
          labels: isUnder ? ['Covered', 'Underinsured Gap'] : ['Contents Value', 'Over-coverage'],
          datasets: [{
            data: isUnder ? [coverage, total - coverage] : [total, coverage - total],
            backgroundColor: isUnder ? ['#6366f1', '#ef4444'] : ['#6366f1', '#22c55e'],
            borderWidth: 0
          }]
        },
        options: { responsive: true, cutout: '70%' }
      });
    }
  }

  get statusColor(): string {
    const s = this.dashboard?.status;
    if (s === 'underinsured') return 'text-red-600';
    if (s === 'overinsured') return 'text-yellow-600';
    if (s === 'adequately_insured') return 'text-green-600';
    return 'text-gray-500';
  }

  get statusLabel(): string {
    const s = this.dashboard?.status;
    if (s === 'underinsured') return '⚠️ Underinsured';
    if (s === 'overinsured') return '✅ Overinsured (paying too much)';
    if (s === 'adequately_insured') return '✅ Adequately Insured';
    return 'No policy set';
  }

  formatCurrency(val: number): string {
    return '£' + val.toLocaleString('en-GB', { minimumFractionDigits: 2 });
  }
}