import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  name:any;
  pass:any;

  constructor(private router: Router){}
  username="admin@123";
  password="123";

  login(){
    if(this.username == this.name && this.password === this.pass){
      alert("Login successful");
      this.router.navigate(['/dashboard']);
      
    }
    else{
      alert("invalid username or password");
    }
  }
}
