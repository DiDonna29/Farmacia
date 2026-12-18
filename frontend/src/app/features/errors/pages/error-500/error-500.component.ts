import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-error-500',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="px-3">
      <div class="row min-vh-100 flex-center p-5">
        <div class="col-12 col-xl-10 col-xxl-8">
          <div class="row justify-content-center align-items-center g-5">
            <div class="col-12 col-lg-6 text-center text-lg-start">
              <img class="img-fluid mb-6 w-50 w-lg-75 d-dark-none" src="assets/img/spot-illustrations/500.png" alt="500" />
              <img class="img-fluid mb-6 w-50 w-lg-75 d-light-none" src="assets/img/spot-illustrations/dark_500.png" alt="500" />
              <h2 class="text-body-highlight fw-bolder mb-3">Error inesperado</h2>
              <p class="text-body-tertiary mb-5">
                Ocurrió un problema interno en el servidor. Por favor, intenta nuevamente más tarde o contacta con soporte.
              </p>
              <a class="btn btn-lg btn-primary" routerLink="/">
                <span class="fas fa-home me-2"></span>Volver al inicio
              </a>
            </div>
            <div class="col-12 col-lg-6 text-center text-lg-end">
              <img class="img-fluid w-md-80 d-dark-none" src="assets/img/spot-illustrations/500-illustration.png" alt="500 Illustration" />
              <img class="img-fluid w-md-80 d-light-none" src="assets/img/spot-illustrations/dark_500-illustration.png" alt="500 Illustration" />
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class Error500Component {}
