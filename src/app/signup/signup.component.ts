import { Component } from '@angular/core';
import { ApiService } from '../service/api.service';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.css'
})
export class SignupComponent {
  constructor(private apiService: ApiService,private router:Router) { }
  pass:any;
  name:any;
  register(data: any) 
  {
    this.apiService.addemp(data.value).subscribe((resp)=>
    {
      console.log("resp");
      alert("added successfully...!");
      this.router.navigate(["/dashboard"]);
    },
    (err)=>{
      alert("Error in registration: " + err);
    }
    );
  }
}
