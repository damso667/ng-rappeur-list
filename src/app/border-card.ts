import { Directive, ElementRef, HostListener, Input } from '@angular/core';

@Directive({
  selector: '[appBorderCard]'
})
export class BorderCard {

  private initialBorderColor: string = '#f5f5f5';
  private hoverBorderColor: string = '#40a9ffff';


  @Input('appBorderCard') borderColor!: string;//recupere la valeur de l'attribut appBorderCard

  constructor(private el: ElementRef) {//ElementRef permet d'acceder a l'element DOM sur lequel la directive est appliquee
    this.el.nativeElement.style.borderStyle = 'solid';
    this.el.nativeElement.style.borderWidth = '4px';
    this.setBorderColor(this.initialBorderColor);
   }

setBorderColor(color: string): void {//methode pour changer la couleur de la bordure
  this.el.nativeElement.style.setProperty('border', `solid 4px ${color}`, 'important');
}

  @HostListener('mouseenter') onMouseEnter() {//quand la souris entre dans l'element
    this.setBorderColor(this.borderColor || this.hoverBorderColor);
  }

  @HostListener('mouseleave') onMouseLeave() {//quand la souris sort de l'element
    this.setBorderColor(this.initialBorderColor);
  }

}
