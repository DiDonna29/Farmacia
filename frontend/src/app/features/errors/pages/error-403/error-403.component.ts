import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-error-403',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="px-3">
      <div class="row min-vh-100 flex-center p-5">
        <div class="col-12 col-xl-10 col-xxl-8">
          <div class="row justify-content-center align-items-center g-5">
            <div class="col-12 col-lg-6 text-center text-lg-start">
              <img class="img-fluid mb-6 w-50 w-lg-75 d-dark-none" src="assets/img/spot-illustrations/403.png" alt="403" />
              <img class="img-fluid mb-6 w-50 w-lg-75 d-light-none" src="assets/img/spot-illustrations/dark_403.png" alt="403" />
              <h2 class="text-body-highlight fw-bolder mb-3">Acceso denegado</h2>
              <p class="text-body-tertiary mb-5">
                No tienes los permisos necesarios para acceder a este módulo o recurso protegido.
              </p>
              <a class="btn btn-lg btn-primary" routerLink="/">
                <span class="fas fa-home me-2"></span>Volver al inicio
              </a>
            </div>
            <div class="col-12 col-lg-6 text-center text-lg-end">
              <img class="img-fluid w-md-80 d-dark-none" src="assets/img/spot-illustrations/403-illustration.png" alt="403 Illustration" />
              <img class="img-fluid w-md-80 d-light-none" src="assets/img/spot-illustrations/dark_403-illustration.png" alt="403 Illustration" />
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class Error403Component {}
