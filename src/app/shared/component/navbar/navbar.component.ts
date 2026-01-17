import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent implements OnInit {
  isLoggedIn: boolean = true;

  constructor(private _router:Router) { }

  ngOnInit(): void {
  }

  logout(){
     localStorage.clear();
    this.isLoggedIn = true;
    this._router.navigate(['/login']);
  }

}
