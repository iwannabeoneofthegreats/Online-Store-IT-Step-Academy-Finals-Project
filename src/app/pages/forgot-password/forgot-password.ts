import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { finalize, TimeoutError, timeout } from 'rxjs';
import { StoreService } from '../../services/store';

@Component({
  selector: 'app-forgot-password',
  imports: [FormsModule],
  templateUrl: './forgot-password.html',
  styleUrl: './forgot-password.scss',
})
export class ForgotPassword {
  private readonly service = inject(StoreService);
  email = '';
  readonly loading = signal(false);
  readonly requestSent = signal(false);
  readonly error = signal('');

  getForgotPassword() {
    if (!this.email.trim() || this.loading()) {
      return;
    }

    this.loading.set(true);
    this.error.set('');

    this.service
      .forgotPassword(this.email.trim())
      .pipe(
        timeout({ first: 15000 }),
        finalize(() => this.loading.set(false)),
      )
      .subscribe({
        next: () => {
          this.requestSent.set(true);
        },
        error: (error: unknown) => {
          if (error instanceof TimeoutError) {
            this.error.set('The server took too long to respond. Please try again.');
          } else if (error instanceof HttpErrorResponse) {
            this.error.set(
              error.error?.detail ?? 'We could not send the reset link. Please try again.',
            );
          } else if (error instanceof Error) {
            this.error.set(error.message);
          } else {
            this.error.set('We could not send the reset link. Please try again.');
          }
        },
      });
  }
}
