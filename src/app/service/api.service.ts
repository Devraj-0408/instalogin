import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  constructor(private http:HttpClient) { }

  url="http://localhost:3000/Employee";
  public getdata(){
    return this.http.get(this.url);
  }

  public addemp(data:any){
    return this.http.post(this.url,data);
  }
}
