import { Component, inject } from '@angular/core';
import { RouterModule, RouterLink } from '@angular/router';
import { UserService } from './services/user.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterModule, RouterLink],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'threads-app';
  userService = inject(UserService);
  constructor() {
    const user = this.userService.getUserFromStorage();
    if(!user){
      const randomNumber = Math.ceil(Math.random()*400+1000);
      const randomName = `guest_${randomNumber}`;
      this.userService.createUser(randomName)
        .subscribe(user => {
          console.log("user created",user)
          this.userService.saveUserToStorage(user);
        });
    }
  }
}
