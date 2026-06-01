import { Component } from '@angular/core';
import { Paragraph } from "../../componenets/paragraph/paragraph";
import { Accordion } from "../../componenets/accordion/accordion";

@Component({
  selector: 'app-about',
  imports: [Paragraph, Accordion],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {}
