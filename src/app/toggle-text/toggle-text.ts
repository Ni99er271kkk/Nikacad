import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-toggle-text',
  imports: [CommonModule],
  templateUrl: './toggle-text.html',
  styleUrl: './toggle-text.css'
})
export class ToggleText {
  isVisible = false; 

  toggleVisibility() {
    this.isVisible = !this.isVisible; 
  }
}
