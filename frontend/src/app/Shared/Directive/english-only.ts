import { Directive, HostListener } from '@angular/core';

@Directive({
  selector: '[appEnglishOnly]'
})
export class EnglishOnly {
  @HostListener('keydown', ['$event'])
  onKeyDown(event: KeyboardEvent) {
    const allowedKeys = ['Backspace', 'Tab', 'ArrowLeft', 'ArrowRight', 'Delete', 'Home', 'End', 'Enter'];
    const isEnglishLetter = /^[a-zA-Z0-9@._+-]$/.test(event.key);
    if (event.ctrlKey || event.metaKey) return; // copy, paste, select all
    if (!isEnglishLetter && !allowedKeys.includes(event.key)) {
      event.preventDefault();
    }
  }
}