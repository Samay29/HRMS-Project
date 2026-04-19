import { Component, OnInit, ElementRef, ViewChild } from '@angular/core';
import { ReportsService } from '../services/reports.service';
import { ChartConfiguration, ChartData, ChartEvent, ChartType } from 'chart.js';
import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

@Component({
  selector: 'app-reports-dashboard',
  templateUrl: './reports-dashboard.component.html',
  styleUrls: ['./reports-dashboard.component.css']
})
export class ReportsDashboardComponent implements OnInit {
  @ViewChild('pdfContent') pdfContent!: ElementRef;

  startDate: string = '';
  endDate: string = '';

  // Data Stores
  empData: any = { totalHeadcount: 0, departmentDistribution: {}, employees: [] };
  leaveData: any = { totalLeaves: 0, pendingApprovals: 0, approvedLeaves: 0, leaveTypeDistribution: {}, leaves: [] };
  loading = false;

  // Chart configs
  public deptPieOptions: ChartConfiguration['options'] = { responsive: true, plugins: { legend: { position: 'right' } } };
  public deptPieData: ChartData<'pie', number[], string | string[]> = { labels: [], datasets: [ { data: [] } ] };
  
  public leaveBarOptions: ChartConfiguration['options'] = { responsive: true };
  public leaveBarData: ChartData<'bar'> = { labels: [], datasets: [ { data: [], label: 'Leaves Used' } ] };

  constructor(private reportsService: ReportsService) {}

  ngOnInit() {
    this.fetchReports();
  }

  fetchReports() {
    this.loading = true;
    
    this.reportsService.getEmployeeReport(this.startDate, this.endDate).subscribe(res => {
      this.empData = res;
      this.buildDeptChart();
      this.checkDone();
    });

    this.reportsService.getLeaveReport(this.startDate, this.endDate).subscribe(res => {
      this.leaveData = res;
      this.buildLeaveChart();
      this.checkDone();
    });
  }

  private loadCount = 0;
  checkDone() {
    this.loadCount++;
    if (this.loadCount >= 2) {
      this.loading = false;
      this.loadCount = 0;
    }
  }

  buildDeptChart() {
    const labels = Object.keys(this.empData.departmentDistribution);
    const data = Object.values(this.empData.departmentDistribution) as number[];
    this.deptPieData = {
      labels,
      datasets: [ { 
        data, 
        backgroundColor: ['#42A5F5', '#66BB6A', '#FFA726', '#FF7043', '#AB47BC', '#26A69A'] 
      } ]
    };
  }

  buildLeaveChart() {
    const labels = Object.keys(this.leaveData.leaveTypeDistribution);
    const data = Object.values(this.leaveData.leaveTypeDistribution) as number[];
    this.leaveBarData = {
      labels,
      datasets: [ { data, label: 'Applications', backgroundColor: '#5C6BC0' } ]
    };
  }

  exportToExcel() {
    // We combine basic stats and then employee lists into multi-sheet workbook
    const wb = XLSX.utils.book_new();

    const empStats = [
      { Metric: 'Total Headcount', Value: this.empData.totalHeadcount },
      { Metric: 'Total Leave Applications', Value: this.leaveData.totalLeaves },
      { Metric: 'Pending Approvals', Value: this.leaveData.pendingApprovals },
      { Metric: 'Approved Leaves', Value: this.leaveData.approvedLeaves }
    ];
    const wsSummary = XLSX.utils.json_to_sheet(empStats);
    XLSX.utils.book_append_sheet(wb, wsSummary, 'Summary');

    // Mapped Employees
    const empFlat = this.empData.employees.map((e: any) => ({
      ID: e.id,
      Name: `${e.firstName} ${e.lastName}`,
      Email: e.email,
      Department: e.department?.name || 'Unassigned',
      Status: e.isActive ? 'Active' : 'Inactive',
      Joined: new Date(e.createdAt).toLocaleDateString()
    }));
    const wsEmps = XLSX.utils.json_to_sheet(empFlat);
    XLSX.utils.book_append_sheet(wb, wsEmps, 'Employees');

    XLSX.writeFile(wb, `HRMS_Report_${new Date().getTime()}.xlsx`);
  }

  exportToPDF() {
    const data = this.pdfContent.nativeElement;
    
    html2canvas(data, { scale: 2 }).then(canvas => {
      const imgWidth = 208; // A4 width in mm
      const pageHeight = 295; // A4 height in mm
      const imgHeight = canvas.height * imgWidth / canvas.width;
      
      const contentDataURL = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4'); 
      const position = 0;
      
      pdf.addImage(contentDataURL, 'PNG', 0, position, imgWidth, imgHeight);
      pdf.save(`HRMS_Report_${new Date().getTime()}.pdf`);
    });
  }
}
