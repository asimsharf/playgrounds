import {Component, ViewChild} from '@angular/core';
import {RouterOutlet} from '@angular/router';
import {AssessmentModalComponent} from './shared/assessment-modal/assessment-modal.component';
import {CommonModule, NgIf} from '@angular/common';
import {FormsModule, NgModel} from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, AssessmentModalComponent, CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'playgrounds';

  @ViewChild('assessmentModal') assessmentModal!: AssessmentModalComponent;
  hasSupportingDocs: boolean = true;
  rejected: boolean = false;

  onSubmit(event: any) {
    console.log('onSubmit event', event);
    console.log('Has supporting docs:', this.hasSupportingDocs);
    console.log('Rejected:', this.rejected);

    this.assessmentModal.close();
  }
}
