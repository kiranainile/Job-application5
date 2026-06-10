import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
     submitted = false
  skills = {
    HTML : false,
    CSS : false,
     JAVASCRIPT: false,
    ANGULAR : false
  }

  title = 'Job-application5';
  
    @ViewChild('JobForm') JobForm !: NgForm
Experience: any;

  isSkillSelect () : boolean {
    return Object.values(this.skills).some(s => s)
  }

  onjobsubmit(){
    this.submitted = true

    if(this.JobForm.invalid){
      return this.JobForm.control.markAllAsTouched()
    }
    console.log(this.JobForm.value);

    if(!this.isSkillSelect()){
      return ;
    }
    this.JobForm.reset()
  }

}
