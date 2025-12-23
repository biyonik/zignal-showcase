import { Directive, Input, Output, EventEmitter } from '@angular/core';
import { FormGroup, FormControl, } from '@angular/forms';
import * as i0 from "@angular/core";
/**
 * @fileoverview
 * TR: FormSchema'dan otomatik Angular FormGroup oluşturan directive.
 * Zod validasyonlarını Angular validators'a dönüştürür.
 *
 * EN: Directive that automatically creates Angular FormGroup from FormSchema.
 * Converts Zod validations to Angular validators.
 *
 * @author Ahmet ALTUN <ahmet.altun60@gmail.com>
 * @see https://github.com/biyonik/zignal
 */
/**
 * TR: Zod schema'yı Angular validator fonksiyonuna dönüştürür.
 *
 * EN: Converts Zod schema to Angular validator function.
 *
 * @param field - TR: Zignal field / EN: Zignal field
 * @returns TR: Angular validator fonksiyonu / EN: Angular validator function
 */
export function zodValidator(field) {
    return (control) => {
        const result = field.schema().safeParse(control.value);
        if (result.success) {
            return null;
        }
        const errors = {};
        for (const error of result.error.errors) {
            errors[error.code || 'zodError'] = {
                message: error.message,
                path: error.path,
            };
        }
        return errors;
    };
}
/**
 * TR: FormSchema'dan Angular FormGroup oluşturan yardımcı fonksiyon.
 *
 * EN: Helper function to create Angular FormGroup from FormSchema.
 *
 * @param schema - TR: Zignal FormSchema / EN: Zignal FormSchema
 * @param initialValues - TR: Başlangıç değerleri / EN: Initial values
 * @returns TR: Angular FormGroup / EN: Angular FormGroup
 *
 * @example
 * ```typescript
 * const userSchema = new FormSchema<UserForm>([
 *   new StringField('email', 'E-posta', { required: true, email: true }),
 *   new NumberField('age', 'Yaş', { min: 18 })
 * ]);
 *
 * const form = createFormGroup(userSchema, { email: '', age: null });
 * ```
 */
export function createFormGroup(schema, initialValues) {
    const controls = {};
    for (const field of schema.getFields()) {
        const initialValue = initialValues?.[field.name] ?? null;
        controls[field.name] = new FormControl(initialValue, {
            validators: [zodValidator(field)],
            updateOn: 'change',
        });
    }
    return new FormGroup(controls);
}
/**
 * TR: FormGroup'u FormSchema ile senkronize tutan directive.
 *
 * EN: Directive that keeps FormGroup synchronized with FormSchema.
 *
 * @example
 * ```html
 * <form [zgForm]="userSchema" (formReady)="onFormReady($event)">
 *   <input formControlName="email" />
 *   <input formControlName="age" type="number" />
 *   <button type="submit">Kaydet</button>
 * </form>
 * ```
 */
export class ZgFormDirective {
    /**
     * TR: Bağlanacak FormSchema.
   *
   * EN: FormSchema to bind.
   */
    schema;
    /**
     * TR: Başlangıç değerleri.
     *
     * EN: Initial values.
     */
    initialValues;
    /**
     * TR: FormGroup hazır olduğunda emit edilir.
     *
     * EN: Emitted when FormGroup is ready.
     */
    formReady = new EventEmitter();
    /**
     * TR: Form submit edildiğinde emit edilir (valid ise).
     *
     * EN: Emitted when form is submitted (if valid).
     */
    formSubmit = new EventEmitter();
    /**
     * TR: Oluşturulan FormGroup.
     *
     * EN: Created FormGroup.
     */
    formGroup;
    /**
     * TR: Zignal FormState.
     *
     * EN: Zignal FormState.
     */
    formState;
    ngOnInit() {
        this.initializeForm();
    }
    /**
     * TR: Form'u initialize eder.
     *
     * EN: Initializes the form.
     */
    initializeForm() {
        // TR: Angular FormGroup oluştur
        // EN: Create Angular FormGroup
        this.formGroup = createFormGroup(this.schema, this.initialValues);
        // TR: Zignal FormState oluştur
        // EN: Create Zignal FormState
        this.formState = this.schema.createForm(this.initialValues);
        // TR: FormGroup'u emit et
        // EN: Emit FormGroup
        this.formReady.emit(this.formGroup);
    }
    /**
     * TR: Form'u submit eder.
     *
     * EN: Submits the form.
     */
    submit() {
        if (this.formGroup.valid) {
            this.formSubmit.emit(this.formGroup.value);
        }
        else {
            this.markAllAsTouched();
        }
    }
    /**
     * TR: Tüm alanları touched olarak işaretler.
     *
     * EN: Marks all fields as touched.
     */
    markAllAsTouched() {
        Object.values(this.formGroup.controls).forEach((control) => {
            control.markAsTouched();
        });
    }
    /**
     * TR: Form'u sıfırlar.
     *
     * EN: Resets the form.
     */
    reset(values) {
        this.formGroup.reset(values ?? this.initialValues);
    }
    /**
     * TR: Belirli bir alanın hata mesajını döner.
     *
     * EN: Returns error message for a specific field.
     */
    getErrorMessage(fieldName) {
        const control = this.formGroup.get(fieldName);
        if (!control || !control.errors || !control.touched) {
            return null;
        }
        const firstError = Object.values(control.errors)[0];
        if (typeof firstError === 'object' && 'message' in firstError) {
            return firstError.message;
        }
        return 'Geçersiz değer';
    }
    /**
     * TR: Form'un valid olup olmadığını döner.
     *
     * EN: Returns whether form is valid.
     */
    get isValid() {
        return this.formGroup.valid;
    }
    /**
     * TR: Form değerlerini döner.
     *
     * EN: Returns form values.
     */
    get values() {
        return this.formGroup.value;
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "17.3.12", ngImport: i0, type: ZgFormDirective, deps: [], target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "14.0.0", version: "17.3.12", type: ZgFormDirective, isStandalone: true, selector: "[zgForm]", inputs: { schema: ["zgForm", "schema"], initialValues: "initialValues" }, outputs: { formReady: "formReady", formSubmit: "formSubmit" }, exportAs: ["zgForm"], ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "17.3.12", ngImport: i0, type: ZgFormDirective, decorators: [{
            type: Directive,
            args: [{
                    selector: '[zgForm]',
                    standalone: true,
                    exportAs: 'zgForm',
                }]
        }], propDecorators: { schema: [{
                type: Input,
                args: [{ required: true, alias: 'zgForm' }]
            }], initialValues: [{
                type: Input
            }], formReady: [{
                type: Output
            }], formSubmit: [{
                type: Output
            }] } });
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiemctZm9ybS5kaXJlY3RpdmUuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9zcmMvbGliL2Zvcm1zL3pnLWZvcm0uZGlyZWN0aXZlLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBLE9BQU8sRUFDTCxTQUFTLEVBQ1QsS0FBSyxFQUNMLE1BQU0sRUFDTixZQUFZLEVBRWIsTUFBTSxlQUFlLENBQUM7QUFDdkIsT0FBTyxFQUNMLFNBQVMsRUFDVCxXQUFXLEdBR1osTUFBTSxnQkFBZ0IsQ0FBQzs7QUFJeEI7Ozs7Ozs7Ozs7R0FVRztBQUVIOzs7Ozs7O0dBT0c7QUFDSCxNQUFNLFVBQVUsWUFBWSxDQUFJLEtBQWdCO0lBQzlDLE9BQU8sQ0FBQyxPQUF3QixFQUEyQixFQUFFO1FBQzNELE1BQU0sTUFBTSxHQUFHLEtBQUssQ0FBQyxNQUFNLEVBQUUsQ0FBQyxTQUFTLENBQUMsT0FBTyxDQUFDLEtBQUssQ0FBQyxDQUFDO1FBRXZELElBQUksTUFBTSxDQUFDLE9BQU8sRUFBRSxDQUFDO1lBQ25CLE9BQU8sSUFBSSxDQUFDO1FBQ2QsQ0FBQztRQUVELE1BQU0sTUFBTSxHQUFxQixFQUFFLENBQUM7UUFDcEMsS0FBSyxNQUFNLEtBQUssSUFBSSxNQUFNLENBQUMsS0FBSyxDQUFDLE1BQU0sRUFBRSxDQUFDO1lBQ3hDLE1BQU0sQ0FBQyxLQUFLLENBQUMsSUFBSSxJQUFJLFVBQVUsQ0FBQyxHQUFHO2dCQUNqQyxPQUFPLEVBQUUsS0FBSyxDQUFDLE9BQU87Z0JBQ3RCLElBQUksRUFBRSxLQUFLLENBQUMsSUFBSTthQUNqQixDQUFDO1FBQ0osQ0FBQztRQUVELE9BQU8sTUFBTSxDQUFDO0lBQ2hCLENBQUMsQ0FBQztBQUNKLENBQUM7QUFFRDs7Ozs7Ozs7Ozs7Ozs7Ozs7O0dBa0JHO0FBQ0gsTUFBTSxVQUFVLGVBQWUsQ0FDN0IsTUFBcUIsRUFDckIsYUFBMEI7SUFFMUIsTUFBTSxRQUFRLEdBQWdDLEVBQUUsQ0FBQztJQUVqRCxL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UUFBUSxJQUFJLFNBQVMsSUFBSSxVQUFVLEVBQUUsQ0FBQztZQUM5RCxPQUFPLFVBQVUsQ0FBQyxPQUFPLENBQUM7UUFDNUIsQ0FBQztRQUVELE9BQU8sZ0JBQWdCLENBQUM7SUFDMUIsQ0FBQztJQUVEOzs7O09BSUc7SUFDSCxJQUFJLE9BQU87UUFDVCxPQUFPLElBQUksQ0FBQyxTQUFTLENBQUMsS0FBSyxDQUFDO0lBQzlCLENBQUM7SUFFRDs7OztPQUlHO0lBQ0gsSUFBSSxNQUFNO1FBQ1IsT0FBTyxJQUFJLENBQUMsU0FBUyxDQUFDLEtBQVUsQ0FBQztJQUNuQyxDQUFDO3dHQXRJVSxlQUFlOzRGQUFmLGVBQWU7OzRGQUFmLGVBQWU7a0JBTDNCLFNBQVM7bUJBQUM7b0JBQ1QsUUFBUSxFQUFFLFVBQVU7b0JBQ3BCLFVBQVUsRUFBRSxJQUFJO29CQUNoQixRQUFRLEVBQUUsUUFBUTtpQkFDbkI7OEJBTzZDLE1BQU07c0JBQWpELEtBQUs7dUJBQUMsRUFBRSxRQUFRLEVBQUUsSUFBSSxFQUFFLEtBQUssRUFBRSxRQUFRLEVBQUU7Z0JBT2pDLGFBQWE7c0JBQXJCLEtBQUs7Z0JBT0ksU0FBUztzQkFBbEIsTUFBTTtnQkFPRyxVQUFVO3NCQUFuQixNQUFNIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHtcbiAgRGlyZWN0aXZlLFxuICBJbnB1dCxcbiAgT3V0cHV0LFxuICBFdmVudEVtaXR0ZXIsXG4gIE9uSW5pdFxufSBmcm9tICdAYW5ndWxhci9jb3JlJztcbmltcG9ydCB7XG4gIEZvcm1Hcm91cCxcbiAgRm9ybUNvbnRyb2wsXG4gIEFic3RyYWN0Q29udHJvbCxcbiAgVmFsaWRhdGlvbkVycm9ycyxcbn0gZnJvbSAnQGFuZ3VsYXIvZm9ybXMnO1xuaW1wb3J0IHsgRm9ybVNjaGVtYSwgRm9ybVN0YXRlIH0gZnJvbSAnLi4vY29yZS9mb3JtLXN0YXRlJztcbmltcG9ydCB7IElGaWVsZCB9IGZyb20gJy4uL2NvcmUvaW50ZXJmYWNlcyc7XG5cbi8qKlxuICogQGZpbGVvdmVydmlld1xuICogVFI6IEZvcm1TY2hlbWEnZGFuIG90b21hdGlrIEFuZ3VsYXIgRm9ybUdyb3VwIG9sdcWfdHVyYW4gZGlyZWN0aXZlLlxuICogWm9kIHZhbGlkYXN5b25sYXLEsW7EsSBBbmd1bGFyIHZhbGlkYXRvcnMnYSBkw7Zuw7zFn3TDvHLDvHIuXG4gKlxuICogRU46IERpcmVjdGl2ZSB0aGF0IGF1dG9tYXRpY2FsbHkgY3JlYXRlcyBBbmd1bGFyIEZvcm1Hcm91cCBmcm9tIEZvcm1TY2hlbWEuXG4gKiBDb252ZXJ0cyBab2QgdmFsaWRhdGlvbnMgdG8gQW5ndWxhciB2YWxpZGF0b3JzLlxuICpcbiAqIEBhdXRob3IgQWhtZXQgQUxUVU4gPGFobWV0LmFsdHVuNjBAZ21haWwuY29tPlxuICogQHNlZSBodHRwczovL2dpdGh1Yi5jb20vYml5b25pay96aWduYWxcbiAqL1xuXG4vKipcbiAqIFRSOiBab2Qgc2NoZW1hJ3nEsSBBbmd1bGFyIHZhbGlkYXRvciBmb25rc2l5b251bmEgZMO2bsO8xZ90w7xyw7xyLlxuICpcbiAqIEVOOiBDb252ZXJ0cyBab2Qgc2NoZW1hIHRvIEFuZ3VsYXIgdmFsaWRhdG9yIGZ1bmN0aW9uLlxuICpcbiAqIEBwYXJhbSBmaWVsZCAtIFRSOiBaaWduYWwgZmllbGQgLyBFTjogWmlnbmFsIGZpZWxkXG4gKiBAcmV0dXJucyBUUjogQW5ndWxhciB2YWxpZGF0b3IgZm9ua3NpeW9udSAvIEVOOiBBbmd1bGFyIHZhbGlkYXRvciBmdW5jdGlvblxuICovXG5leHBvcnQgZnVuY3Rpb24gem9kVmFsaWRhdG9yPFQ+KGZpZWxkOiBJRmllbGQ8VD4pIHtcbiAgcmV0dXJuIChjb250cm9sOiBBYnN0cmFjdENvbnRyb2wpOiBWYWxpZGF0aW9uRXJyb3JzIHwgbnVsbCA9PiB7XG4gICAgY29uc3QgcmVzdWx0ID0gZmllbGQuc2NoZW1hKCkuc2FmZVBhcnNlKGNvbnRyb2wudmFsdWUpO1xuXG4gICAgaWYgKHJlc3VsdC5zdWNjZXNzKSB7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG5cbiAgICBjb25zdCBlcnJvcnM6IFZhbGlkYXRpb25FcnJvcnMgPSB7fTtcbiAgICBmb3IgKGNvbnN0IGVycm9yIG9mIHJlc3VsdC5lcnJvci5lcnJvcnMpIHtcbiAgICAgIGVycm9yc1tlcnJvci5jb2RlIHx8ICd6b2RFcnJvciddID0ge1xuICAgICAgICBtZXNzYWdlOiBlcnJvci5tZXNzYWdlLFxuICAgICAgICBwYXRoOiBlcnJvci5wYXRoLFxuICAgICAgfTtcbiAgICB9XG5cbiAgICByZXR1cm4gZXJyb3JzO1xuICB9O1xufVxuXG4vKipcbiAqIFRSOiBGb3JtU2NoZW1hJ2RhbiBBbmd1bGFyIEZvcm1Hcm91cCBvbHXFn3R1cmFuIHlhcmTEsW1jxLEgZm9ua3NpeW9uLlxuICpcbiAqIEVOOiBIZWxwZXIgZnVuY3Rpb24gdG8gY3JlYXRlIEFuZ3VsYXIgRm9ybUdyb3VwIGZyb20gRm9ybVNjaGVtYS5cbiAqXG4gKiBAcGFyYW0gc2NoZW1hIC0gVFI6IFppZ25hbCBGb3JtU2NoZW1hIC8gRU46IFppZ25hbCBGb3JtU2NoZW1hXG4gKiBAcGFyYW0gaW5pdGlhbFZhbHVlcyAtIFRSOiBCYcWfbGFuZ8Sxw6cgZGXEn2VybGVyaSAvIEVOOiBJbml0aWFsIHZhbHVlc1xuICogQHJldHVybnMgVFI6IEFuZ3VsYXIgRm9ybUdyb3VwIC8gRU46IEFuZ3VsYXIgRm9ybUdyb3VwXG4gKlxuICogQGV4YW1wbGVcbiAqIGBgYHR5cGVzY3JpcHRcbiAqIGNvbnN0IHVzZXJTY2hlbWEgPSBuZXcgRm9ybVNjaGVtYTxVc2VyRm9ybT4oW1xuICogICBuZXcgU3RyaW5nRmllbGQoJ2VtYWlsJywgJ0UtcG9zdGEnLCB7IHJlcXVpcmVkOiB0cnVlLCBlbWFpbDogdHJ1ZSB9KSxcbiAqICAgbmV3IE51bWJlckZpZWxkKCdhZ2UnLCAnWWHFnycsIHsgbWluOiAxOCB9KVxuICogXSk7XG4gKlxuICogY29uc3QgZm9ybSA9IGNyZWF0ZUZvcm1Hcm91cCh1c2VyU2NoZW1hLCB7IGVtYWlsOiAnJywgYWdlOiBudWxsIH0pO1xuICogYGBgXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVGb3JtR3JvdXA8VCBleHRlbmRzIFJlY29yZDxzdHJpbmcsIHVua25vd24+PihcbiAgc2NoZW1hOiBGb3JtU2NoZW1hPFQ+LFxuICBpbml0aWFsVmFsdWVzPzogUGFydGlhbDxUPlxuKTogRm9ybUdyb3VwIHtcbiAgY29uc3QgY29udHJvbHM6IFJlY29yZDxzdHJpbmcsIEZvcm1Db250cm9sPiA9IHt9O1xuXG4gIGZvciAoY29uc3QgZmllbGQgb2Ygc2NoZW1hLmdldEZpZWxkcygpKSB7XG4gICAgY29uc3QgaW5pdGlhbFZhbHVlID0gaW5pdGlhbFZhbHVlcz8uW2ZpZWxkLm5hbWUgYXMga2V5b2YgVF0gPz8gbnVsbDtcblxuICAgIGNvbnRyb2xzW2ZpZWxkLm5hbWVdID0gbmV3IEZvcm1Db250cm9sKGluaXRpYWxWYWx1ZSwge1xuICAgICAgdmFsaWRhdG9yczogW3pvZFZhbGlkYXRvcihmaWVsZCldLFxuICAgICAgdXBkYXRlT246ICdjaGFuZ2UnLFxuICAgIH0pO1xuICB9XG5cbiAgcmV0dXJuIG5ldyBGb3JtR3JvdXAoY29udHJvbHMpO1xufVxuXG4vKipcbiAqIFRSOiBGb3JtR3JvdXAndSBGb3JtU2NoZW1hIGlsZSBzZW5rcm9uaXplIHR1dGFuIGRpcmVjdGl2ZS5cbiAqXG4gKiBFTjogRGlyZWN0aXZlIHRoYXQga2VlcHMgRm9ybUdyb3VwIHN5bmNocm9uaXplZCB3aXRoIEZvcm1TY2hlbWEuXG4gKlxuICogQGV4YW1wbGVcbiAqIGBgYGh0bWxcbiAqIDxmb3JtIFt6Z0Zvcm1dPVwidXNlclNjaGVtYVwiIChmb3JtUmVhZHkpPVwib25Gb3JtUmVhZHkoJGV2ZW50KVwiPlxuICogICA8aW5wdXQgZm9ybUNvbnRyb2xOYW1lPVwiZW1haWxcIiAvPlxuICogICA8aW5wdXQgZm9ybUNvbnRyb2xOYW1lPVwiYWdlXCIgdHlwZT1cIm51bWJlclwiIC8+XG4gKiAgIDxidXR0b24gdHlwZT1cInN1Ym1pdFwiPktheWRldDwvYnV0dG9uPlxuICogPC9mb3JtPlxuICogYGBgXG4gKi9cbkBEaXJlY3RpdmUoe1xuICBzZWxlY3RvcjogJ1t6Z0Zvcm1dJyxcbiAgc3RhbmRhbG9uZTogdHJ1ZSxcbiAgZXhwb3J0QXM6ICd6Z0Zvcm0nLFxufSlcbmV4cG9ydCBjbGFzcyBaZ0Zvcm1EaXJlY3RpdmU8VCBleHRlbmRzIFJlY29yZDxzdHJpbmcsIHVua25vd24+PiBpbXBsZW1lbnRzIE9uSW5pdCB7XG4gICAgLyoqXG4gICAgICogVFI6IEJhxJ9sYW5hY2FrIEZvcm1TY2hlbWEuXG4gICAqXG4gICAqIEVOOiBGb3JtU2NoZW1hIHRvIGJpbmQuXG4gICAqL1xuICBASW5wdXQoeyByZXF1aXJlZDogdHJ1ZSwgYWxpYXM6ICd6Z0Zvcm0nIH0pIHNjaGVtYSE6IEZvcm1TY2hlbWE8VD47XG5cbiAgLyoqXG4gICAqIFRSOiBCYcWfbGFuZ8Sxw6cgZGXEn2VybGVyaS5cbiAgICpcbiAgICogRU46IEluaXRpYWwgdmFsdWVzLlxuICAgKi9cbiAgQElucHV0KCkgaW5pdGlhbFZhbHVlcz86IFBhcnRpYWw8VD47XG5cbiAgLyoqXG4gICAqIFRSOiBGb3JtR3JvdXAgaGF6xLFyIG9sZHXEn3VuZGEgZW1pdCBlZGlsaXIuXG4gICAqXG4gICAqIEVOOiBFbWl0dGVkIHdoZW4gRm9ybUdyb3VwIGlzIHJlYWR5LlxuICAgKi9cbiAgQE91dHB1dCgpIGZvcm1SZWFkeSA9IG5ldyBFdmVudEVtaXR0ZXI8Rm9ybUdyb3VwPigpO1xuXG4gIC8qKlxuICAgKiBUUjogRm9ybSBzdWJtaXQgZWRpbGRpxJ9pbmRlIGVtaXQgZWRpbGlyICh2YWxpZCBpc2UpLlxuICAgKlxuICAgKiBFTjogRW1pdHRlZCB3aGVuIGZvcm0gaXMgc3VibWl0dGVkIChpZiB2YWxpZCkuXG4gICAqL1xuICBAT3V0cHV0KCkgZm9ybVN1Ym1pdCA9IG5ldyBFdmVudEVtaXR0ZXI8VD4oKTtcblxuICAvKipcbiAgICogVFI6IE9sdcWfdHVydWxhbiBGb3JtR3JvdXAuXG4gICAqXG4gICAqIEVOOiBDcmVhdGVkIEZvcm1Hcm91cC5cbiAgICovXG4gIGZvcm1Hcm91cCE6IEZvcm1Hcm91cDtcblxuICAvKipcbiAgICogVFI6IFppZ25hbCBGb3JtU3RhdGUuXG4gICAqXG4gICAqIEVOOiBaaWduYWwgRm9ybVN0YXRlLlxuICAgKi9cbiAgZm9ybVN0YXRlITogRm9ybVN0YXRlPFQ+O1xuXG4gIG5nT25Jbml0KCk6IHZvaWQge1xuICAgIHRoaXMuaW5pdGlhbGl6ZUZvcm0oKTtcbiAgfVxuXG4gIC8qKlxuICAgKiBUUjogRm9ybSd1IGluaXRpYWxpemUgZWRlci5cbiAgICpcbiAgICogRU46IEluaXRpYWxpemVzIHRoZSBmb3JtLlxuICAgKi9cbiAgcHJpdmF0ZSBpbml0aWFsaXplRm9ybSgpOiB2b2lkIHtcbiAgICAvLyBUUjogQW5ndWxhciBGb3JtR3JvdXAgb2x1xZ90dXJcbiAgICAvLyBFTjogQ3JlYXRlIEFuZ3VsYXIgRm9ybUdyb3VwXG4gICAgdGhpcy5mb3JtR3JvdXAgPSBjcmVhdGVGb3JtR3JvdXAodGhpcy5zY2hlbWEsIHRoaXMuaW5pdGlhbFZhbHVlcyk7XG5cbiAgICAvLyBUUjogWmlnbmFsIEZvcm1TdGF0ZSBvbHXFn3R1clxuICAgIC8vIEVOOiBDcmVhdGUgWmlnbmFsIEZvcm1TdGF0ZVxuICAgIHRoaXMuZm9ybVN0YXRlID0gdGhpcy5zY2hlbWEuY3JlYXRlRm9ybSh0aGlzLmluaXRpYWxWYWx1ZXMpO1xuXG4gICAgLy8gVFI6IEZvcm1Hcm91cCd1IGVtaXQgZXRcbiAgICAvLyBFTjogRW1pdCBGb3JtR3JvdXBcbiAgICB0aGlzLmZvcm1SZWFkeS5lbWl0KHRoaXMuZm9ybUdyb3VwKTtcbiAgfVxuXG4gIC8qKlxuICAgKiBUUjogRm9ybSd1IHN1Ym1pdCBlZGVyLlxuICAgKlxuICAgKiBFTjogU3VibWl0cyB0aGUgZm9ybS5cbiAgICovXG4gIHN1Ym1pdCgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5mb3JtR3JvdXAudmFsaWQpIHtcbiAgICAgIHRoaXMuZm9ybVN1Ym1pdC5lbWl0KHRoaXMuZm9ybUdyb3VwLnZhbHVlIGFzIFQpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLm1hcmtBbGxBc1RvdWNoZWQoKTtcbiAgICB9XG4gIH1cblxuICAvKipcbiAgICogVFI6IFTDvG0gYWxhbmxhcsSxIHRvdWNoZWQgb2xhcmFrIGnFn2FyZXRsZXIuXG4gICAqXG4gICAqIEVOOiBNYXJrcyBhbGwgZmllbGRzIGFzIHRvdWNoZWQuXG4gICAqL1xuICBtYXJrQWxsQXNUb3VjaGVkKCk6IHZvaWQge1xuICAgIE9iamVjdC52YWx1ZXModGhpcy5mb3JtR3JvdXAuY29udHJvbHMpLmZvckVhY2goKGNvbnRyb2wpID0+IHtcbiAgICAgIGNvbnRyb2wubWFya0FzVG91Y2hlZCgpO1xuICAgIH0pO1xuICB9XG5cbiAgLyoqXG4gICAqIFRSOiBGb3JtJ3Ugc8SxZsSxcmxhci5cbiAgICpcbiAgICogRU46IFJlc2V0cyB0aGUgZm9ybS5cbiAgICovXG4gIHJlc2V0KHZhbHVlcz86IFBhcnRpYWw8VD4pOiB2b2lkIHtcbiAgICB0aGlzLmZvcm1Hcm91cC5yZXNldCh2YWx1ZXMgPz8gdGhpcy5pbml0aWFsVmFsdWVzKTtcbiAgfVxuXG4gIC8qKlxuICAgKiBUUjogQmVsaXJsaSBiaXIgYWxhbsSxbiBoYXRhIG1lc2FqxLFuxLEgZMO2bmVyLlxuICAgKlxuICAgKiBFTjogUmV0dXJucyBlcnJvciBtZXNzYWdlIGZvciBhIHNwZWNpZmljIGZpZWxkLlxuICAgKi9cbiAgZ2V0RXJyb3JNZXNzYWdlKGZpZWxkTmFtZTogc3RyaW5nKTogc3RyaW5nIHwgbnVsbCB7XG4gICAgY29uc3QgY29udHJvbCA9IHRoaXMuZm9ybUdyb3VwLmdldChmaWVsZE5hbWUpO1xuICAgIGlmICghY29udHJvbCB8fCAhY29udHJvbC5lcnJvcnMgfHwgIWNvbnRyb2wudG91Y2hlZCkge1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuXG4gICAgY29uc3QgZmlyc3RFcnJvciA9IE9iamVjdC52YWx1ZXMoY29udHJvbC5lcnJvcnMpWzBdO1xuICAgIGlmICh0eXBlb2YgZmlyc3RFcnJvciA9PT0gJ29iamVjdCcgJiYgJ21lc3NhZ2UnIGluIGZpcnN0RXJyb3IpIHtcbiAgICAgIHJldHVybiBmaXJzdEVycm9yLm1lc3NhZ2U7XG4gICAgfVxuXG4gICAgcmV0dXJuICdHZcOnZXJzaXogZGXEn2VyJztcbiAgfVxuXG4gIC8qKlxuICAgKiBUUjogRm9ybSd1biB2YWxpZCBvbHVwIG9sbWFkxLHEn8SxbsSxIGTDtm5lci5cbiAgICpcbiAgICogRU46IFJldHVybnMgd2hldGhlciBmb3JtIGlzIHZhbGlkLlxuICAgKi9cbiAgZ2V0IGlzVmFsaWQoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMuZm9ybUdyb3VwLnZhbGlkO1xuICB9XG5cbiAgLyoqXG4gICAqIFRSOiBGb3JtIGRlxJ9lcmxlcmluaSBkw7ZuZXIuXG4gICAqXG4gICAqIEVOOiBSZXR1cm5zIGZvcm0gdmFsdWVzLlxuICAgKi9cbiAgZ2V0IHZhbHVlcygpOiBUIHtcbiAgICByZXR1cm4gdGhpcy5mb3JtR3JvdXAudmFsdWUgYXMgVDtcbiAgfVxufVxuIl19