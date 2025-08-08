import { CommonModule } from '@angular/common';
import { Component, HostListener, Input } from '@angular/core';

@Component({
  selector: 'app-pagination',
  imports: [CommonModule],
  templateUrl: './pagination.html',
  styleUrl: './pagination.css'
})
export class Pagination {
    @Input() currentPage!: number;
    @Input() totalPages!: number;
    @Input() maxPagesToShow: number = 5;

    pageNumbers: number[] = [];
    showLeadingEllipsis: boolean = false;
    showTrailingEllipsis: boolean = false;

    onPageChange(page: number) {
        this.currentPage = page;
    }

    @HostListener("window:resize", [])
    onWindowResize() {
        this.maxPagesToShow = window.innerWidth <= 1000 ? (window.innerWidth <= 600 ? 3 : 5): 10;
    }
}
