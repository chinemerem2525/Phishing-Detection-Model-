import { Component } from '@angular/core';
import { EmailService } from './email.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  subject: string = '';   // 👈 explicitly type
  body: string = '';      // 👈 explicitly type
  result: any = null;
  loading = false;

  constructor(private emailService: EmailService) {}

  predict() {
    this.loading = true;
    this.emailService.predict(this.subject, this.body).subscribe({
      next: (res) => {
        this.result = res;
        this.loading = false;
      },
      error: (err) => {
        this.result = { error: err.message };
        this.loading = false;
      }
    });
  }
}
