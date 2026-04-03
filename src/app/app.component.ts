import { Component, ViewChild } from '@angular/core';
import { UserFormComponent } from './user-form/user-form.component';
import { UserListComponent } from './user-list/user-list.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
})
export class AppComponent {
  @ViewChild(UserFormComponent) userForm!: UserFormComponent;
  @ViewChild(UserListComponent) userList!: UserListComponent;

  onEditUser(user: any) {
    this.userForm.loadUserForEdit(user);
  }

  onFormSaved() {
    this.userList.loadUsers();
  }
}