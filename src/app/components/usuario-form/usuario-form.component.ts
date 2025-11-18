import { Component, Inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule } from '@angular/material/dialog';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { UsuariosService } from '../../services/usuarios.service';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

@Component({
  selector: 'app-usuario-form',
  standalone: true,
  imports: [CommonModule, HttpClientModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatSnackBarModule, MatDialogModule],
  templateUrl: './usuario-form.component.html',
  styleUrls: ['./usuario-form.component.css']
})
export class UsuarioFormComponent implements OnInit {
  usuarioForm!: FormGroup;
  isEditMode = false;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private usuariosService: UsuariosService,
    private dialogRef: MatDialogRef<UsuarioFormComponent>,
    private snackBar: MatSnackBar,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  ngOnInit(): void {
    this.usuarioForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]]
    });

    if (this.data) {
      this.isEditMode = true;
      this.usuarioForm.patchValue({ nombre: this.data.nombre, email: this.data.email });
    }
  }

  onSubmit(): void {
    if (this.usuarioForm.invalid) return;
    const payload = this.usuarioForm.value;
    this.loading = true;

    if (this.isEditMode && this.data && this.data.id) {
      this.usuariosService.updateUsuario(this.data.id, payload).subscribe({
        next: () => {
          this.loading = false;
          console.log('UPDATE success');
          this.snackBar.open('Usuario actualizado', 'Cerrar', { duration: 2500 });
          this.dialogRef.close('updated');
        },
        error: (err) => {
          this.loading = false;
          console.error(err);
          this.snackBar.open('Error al actualizar usuario', 'Cerrar', { duration: 3000 });
        }
      });
    } else {
      this.usuariosService.addUsuario(payload).subscribe({
        next: () => {
          this.loading = false;
          console.log('ADD success');
          this.snackBar.open('Usuario agregado', 'Cerrar', { duration: 2500 });
          this.dialogRef.close('saved');
        },
        error: (err) => {
          this.loading = false;
          console.error(err);
          this.snackBar.open('Error al agregar usuario', 'Cerrar', { duration: 3000 });
        }
      });
    }
  }

  onCancel(): void {
    this.dialogRef.close();
  }
}
