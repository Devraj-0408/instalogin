import { Component } from '@angular/core';
import { ApiService } from '../service/api.service';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule,RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {

  constructor(private Sevrvice: ApiService) { }

  data:any;
  getdata(){
    this.Sevrvice.getdata().subscribe((res)=>{
      console.log(res);
      this.data = res;
    },
    (err)=>{
      alert(" invalid path "+ err);
    }
  )
  }
}
