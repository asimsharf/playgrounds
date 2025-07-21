import {Component, ElementRef, Input, ViewChild} from '@angular/core';
import {NgOptimizedImage} from '@angular/common';

declare var bootstrap: any;

@Component({
  selector: 'app-assessment-modal',
  imports: [],
  templateUrl: './assessment-modal.component.html',
  styleUrl: './assessment-modal.component.css'
})
export class AssessmentModalComponent {
  @ViewChild('modalRef', {static: true}) modalRef: ElementRef = new ElementRef(null);
  @Input() title: string = '';
  modalInstance: any;

  open() {
    this.modalInstance = new bootstrap.Modal(this.modalRef.nativeElement);
    this.modalInstance.show();
  }

  close() {
    this.modalInstance?.hide();
  }
}
