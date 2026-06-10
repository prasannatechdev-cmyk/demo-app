import { Component } from '@angular/core';
import { Customdirectives } from '../customdirectives';

@Component({
  selector: 'app-directive',
  imports: [Customdirectives],
  templateUrl: './directive.html',
  styleUrl: './directive.css'
})
export class Directive {

// show=true;


display=true;

}
