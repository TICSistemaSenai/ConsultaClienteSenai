import {Directive,ElementRef,HostListener,Renderer2,forwardRef} from '@angular/core';
import {NG_VALUE_ACCESSOR,ControlValueAccessor} from '@angular/forms';

@Directive({
  selector: '[cnpjMask]',
  standalone: true,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => CnpjMaskDirective),
      multi: true,
    },
  ],
})
export class CnpjMaskDirective implements ControlValueAccessor {
  private onChange: (value: string) => void = () => {};
  private onTouched: () => void = () => {};

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  @HostListener('input', ['$event'])
  onInput(event: Event): void {
    const input = this.el.nativeElement;
    const value = input.value;

    const digits = value.replace(/\D/g, '').slice(0, 14);

    const formatted = this.formatCnpj(digits);

    this.renderer.setProperty(input, 'value', formatted);

    this.onChange(digits);
  }

  @HostListener('blur')
  onBlur(): void {
    this.onTouched();
  }

  writeValue(value: string): void {
    const digits = value ? value.replace(/\D/g, '') : '';
    const formatted = this.formatCnpj(digits);
    this.renderer.setProperty(this.el.nativeElement, 'value', formatted);
  }

  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.renderer.setProperty(this.el.nativeElement, 'disabled', isDisabled);
  }

  private formatCnpj(digits: string): string {
    let result = '';

    if (digits.length > 0) result = digits.substring(0, 2);
    if (digits.length >= 3) result += '.' + digits.substring(2, 5);
    if (digits.length >= 6) result += '.' + digits.substring(5, 8);
    if (digits.length >= 9) result += '/' + digits.substring(8, 12);
    if (digits.length >= 13) result += '-' + digits.substring(12, 14);

    return result;
  }
}
