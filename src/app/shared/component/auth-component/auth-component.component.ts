import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-auth-component',
  templateUrl: './auth-component.component.html',
  styleUrls: ['./auth-component.component.scss'],
})
export class AuthComponentComponent implements OnInit {
show:boolean=false
txt='password'

  allReadyHaveAccount: boolean = false;
  @ViewChild('loginForm') loginFormRef!: NgForm;
  @ViewChild('signUpForm') signUpFormRef!: NgForm;
  constructor(private _authService: AuthService,
    private _router:Router

  ) {}

  ngOnInit(): void {}

  onLogIn() {
    let obj = this.loginFormRef.value;
    this._authService.onLogin(obj).subscribe({
      next: (data) => {
        this._authService.savetoken(data.user.token)
        // localStorage.setItem("token",data.user.token)
        // this._authService.savetoken(data.user.token);
        // this._authService.savetoken(data.fname);
        // this._authService.savetoken(data.lname);
        // this._authService.savetoken(data.mobno);
        // this._authService.saveuserrole(data.saveuserrole);
        this._router.navigate([''])
      },
      error:err=>{
        console.log(err);
        
      }
    });
  }

  onSignUp() {
    let obj=this.signUpFormRef.value;
    this._authService.onsignup(obj)
    .subscribe({
      next:data=>{
        console.log(data);

          this._authService.savetoken(data.token);
        this._authService.savetoken(data.fname);
        this._authService.savetoken(data.lname);
        this._authService.savetoken(data.email);
        this._authService.savetoken(data.mobno);
        this._authService.savetoken(data.password);
        // this._authService.saveuserrole(data.userRole)

      },
      error:err=>{
        console.log(err);
        
      }
    })

  }

  //   showLoginPassword = false;
  // showSignupPassword = false;
  // showConfirmPassword = false;

  visibile(){
this.show=true
this.txt='text'
  }

  visibileof(){
this.show=false
this.txt='password'
  }
}
