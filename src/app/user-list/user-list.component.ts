import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { UserService } from '../services/user.service';

@Component({
  selector: 'app-user-list',
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.css']
})
export class UserListComponent implements OnInit {
  @Output() editUser = new EventEmitter<any>();
  users: any[] = [];

  constructor(private userService: UserService) {}

  ngOnInit() { this.loadUsers(); }

  loadUsers() {
    this.userService.getUsers().subscribe(data => this.users = data);
  }

  onEdit(user: any) {
    this.editUser.emit(user);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  deleteUser(id: string) {
    if (confirm('Delete this user?')) {
      this.userService.deleteUser(id).subscribe(() => this.loadUsers());
    }
  }

  downloadPdf(id: string) {
    this.userService.downloadPdf(id).subscribe(blob => {
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `user_${id}.pdf`;
      a.click();
    });
  }
}