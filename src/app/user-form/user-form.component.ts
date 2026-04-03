import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UserService } from '../services/user.service';

@Component({
  selector: 'app-user-form',
  templateUrl: './user-form.component.html',
  styleUrls: ['./user-form.component.css']
})
export class UserFormComponent implements OnInit {
  @ViewChild('signatureCanvas') signatureCanvas!: ElementRef<HTMLCanvasElement>;

  form!: FormGroup;
  isDrawing = false;
  ctx!: CanvasRenderingContext2D;
  isEditMode = false;
  editUserId: string | null = null;

  cascadeData: any = {
    USA: {
      California: ['Los Angeles', 'San Francisco', 'San Diego'],
      Texas: ['Houston', 'Austin', 'Dallas'],
      'New York': ['New York City', 'Buffalo', 'Rochester']
    },
    India: {
      Maharashtra: ['Mumbai', 'Pune', 'Nagpur'],
      Karnataka: ['Bangalore', 'Mysore', 'Mangalore'],
      Delhi: ['New Delhi', 'Noida', 'Gurgaon']
    },
    Canada: {
      Ontario: ['Toronto', 'Ottawa', 'Hamilton'],
      Quebec: ['Montreal', 'Quebec City', 'Laval'],
      'British Columbia': ['Vancouver', 'Victoria', 'Kelowna']
    }
  };

  countries = ['USA', 'India', 'Canada'];
  states: string[] = [];
  cities: string[] = [];

  constructor(private fb: FormBuilder, private userService: UserService) { }

  ngOnInit() {
    this.form = this.fb.group({
      fullName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
      dob: ['', Validators.required],
      gender: ['', Validators.required],
      predictedAge: [{ value: '', disabled: true }],
      address1: ['', [Validators.required, Validators.maxLength(100)]],
      address2: ['', Validators.maxLength(100)],
      country: ['', Validators.required],
      state: ['', Validators.required],
      city: ['', Validators.required],
      zipCode: ['', [Validators.required, Validators.pattern(/^[a-zA-Z0-9]{5,6}$/)]],
      occupation: ['', Validators.required],
      annualIncome: [''],
    });
  }

  ngAfterViewInit() {
    this.initCanvas();
  }

  initCanvas() {
    const canvas = this.signatureCanvas.nativeElement;
    this.ctx = canvas.getContext('2d')!;
    this.ctx.strokeStyle = '#000';
    this.ctx.lineWidth = 2;
    this.ctx.lineCap = 'round';

    canvas.addEventListener('mousedown', (e) => { this.isDrawing = true; this.ctx.beginPath(); });
    canvas.addEventListener('mouseup', () => { this.isDrawing = false; });
    canvas.addEventListener('mousemove', (e) => this.draw(e));

    // Touch support
    canvas.addEventListener('touchstart', (e) => { e.preventDefault(); this.isDrawing = true; this.ctx.beginPath(); });
    canvas.addEventListener('touchend', () => { this.isDrawing = false; });
    canvas.addEventListener('touchmove', (e) => { e.preventDefault(); this.drawTouch(e); });
  }

  draw(e: MouseEvent) {
    if (!this.isDrawing) return;
    const rect = this.signatureCanvas.nativeElement.getBoundingClientRect();
    this.ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
    this.ctx.stroke();
    this.ctx.beginPath();
    this.ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
  }

  drawTouch(e: TouchEvent) {
    if (!this.isDrawing) return;
    const rect = this.signatureCanvas.nativeElement.getBoundingClientRect();
    const touch = e.touches[0];
    this.ctx.lineTo(touch.clientX - rect.left, touch.clientY - rect.top);
    this.ctx.stroke();
    this.ctx.beginPath();
    this.ctx.moveTo(touch.clientX - rect.left, touch.clientY - rect.top);
  }

  clearSignature() {
    const canvas = this.signatureCanvas.nativeElement;
    this.ctx.clearRect(0, 0, canvas.width, canvas.height);
  }

  onCountryChange(country: string) {
    this.states = Object.keys(this.cascadeData[country] || {});
    this.cities = [];
    this.form.patchValue({ state: '', city: '' });
  }

  onStateChange(state: string) {
    const country = this.form.get('country')?.value;
    this.cities = this.cascadeData[country]?.[state] || [];
    this.form.patchValue({ city: '' });
  }

  onNameBlur() {
    const name = this.form.get('fullName')?.value;
    if (name && name.length >= 2) {
      this.userService.predictAge(name).subscribe((res: any) => {
        this.form.patchValue({ predictedAge: res.age });
      });
    }
  }

  validateAge(dob: string): boolean {
    const today = new Date();
    const birthDate = new Date(dob);
    const age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    return age > 18 || (age === 18 && m >= 0);
  }

  // ✅ Called from user-list via app.component
  loadUserForEdit(user: any) {
    this.isEditMode = true;
    this.editUserId = user._id;

    // Populate cascading dropdowns first
    this.states = Object.keys(this.cascadeData[user.country] || {});
    this.cities = this.cascadeData[user.country]?.[user.state] || [];

    // Format date to yyyy-MM-dd for input[type=date]
    const dob = user.dob ? new Date(user.dob).toISOString().split('T')[0] : '';

    this.form.patchValue({
      fullName: user.fullName,
      email: user.email,
      phone: user.phone,
      dob: dob,
      gender: user.gender,
      predictedAge: user.predictedAge,
      address1: user.address1,
      address2: user.address2 || '',
      country: user.country,
      state: user.state,
      city: user.city,
      zipCode: user.zipCode,
      occupation: user.occupation,
      annualIncome: user.annualIncome || '',
    });

    // Load existing signature on canvas
    if (user.signature) {
      const img = new Image();
      img.onload = () => {
        const canvas = this.signatureCanvas.nativeElement;
        this.ctx.clearRect(0, 0, canvas.width, canvas.height);
        this.ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      };
      img.src = user.signature;
    }
  }

  cancelEdit() {
    this.isEditMode = false;
    this.editUserId = null;
    this.form.reset();
    this.clearSignature();
  }

  onSubmit() {
    if (this.form.invalid) return;

    if (!this.validateAge(this.form.get('dob')?.value)) {
      alert('User must be at least 18 years old.');
      return;
    }

    const canvas = this.signatureCanvas.nativeElement;
    const signature = canvas.toDataURL('image/png');
    const formData = { ...this.form.getRawValue(), signature };

    if (this.isEditMode && this.editUserId) {
      // UPDATE
      this.userService.updateUser(this.editUserId, formData).subscribe(() => {
        alert('User updated successfully!');
        this.cancelEdit();
        // Refresh list
        window.dispatchEvent(new CustomEvent('refreshUserList'));
      });
    } else {
      // CREATE
      this.userService.createUser(formData).subscribe(() => {
        alert('User saved successfully!');
        this.form.reset();
        this.clearSignature();
        window.dispatchEvent(new CustomEvent('refreshUserList'));
      });
    }
  }
}