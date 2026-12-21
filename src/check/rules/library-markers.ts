/** The attributes that show a control is the one of the component library. */
export interface LibraryMarkers {
  button: RegExp;
  input: RegExp;
  select: RegExp | null;
  buttonName: string;
  inputName: string;
  selectName: string;
}

/** For Bootstrap the native elements are the library: class btn, form-control and form-select. */
const BOOTSTRAP: LibraryMarkers = {
  button: /class=["'][^"']*\bbtn\b/,
  input: /\bform-control\b/,
  select: /\bform-select\b/,
  buttonName: 'class="btn btn-primary"',
  inputName: 'class="form-control"',
  selectName: 'class="form-select"',
};

const LIBRARY_MARKERS: Record<string, LibraryMarkers> = {
  'Angular Material': {
    button: /\b(mat-button|mat-flat-button|mat-raised-button|mat-stroked-button|mat-icon-button|mat-fab|mat-mini-fab|matButton|matIconButton|matFab|matMiniFab)\b/,
    input: /\b(matInput|matChipInput|matSlider\w*)\b/,
    select: /\b(mat-select|matNativeControl)\b/,
    buttonName: 'mat-button',
    inputName: 'matInput inside mat-form-field',
    selectName: 'mat-select',
  },
  PrimeNG: {
    button: /\b(pButton|p-button)\b/,
    input: /\b(pInputText|pInputNumber|pInputMask|pTextarea|pInputTextarea)\b/,
    select: /\b(p-select|p-dropdown|pSelect)\b/,
    buttonName: 'p-button',
    inputName: 'pInputText',
    selectName: 'p-select',
  },
  'Taiga UI': {
    button: /\btuiButton\b/,
    input: /\b(tuiTextfield|tuiInput\w*)\b/,
    select: /\btuiSelect\b/,
    buttonName: 'tuiButton',
    inputName: 'tuiTextfield',
    selectName: 'tuiSelect',
  },
  'NG-ZORRO': {
    button: /\bnz-button\b/,
    input: /\bnz-input\b/,
    select: /\bnz-select\b/,
    buttonName: 'nz-button',
    inputName: 'nz-input',
    selectName: 'nz-select',
  },
  Spartan: {
    button: /\b(hlmBtn|brnButton)\b/,
    input: /\b(hlmInput|brnInput)\b/,
    select: /\b(hlmSelect|brnSelect)\b/,
    buttonName: 'hlmBtn',
    inputName: 'hlmInput',
    selectName: 'hlm-select',
  },
  'ng-bootstrap': BOOTSTRAP,
  Bootstrap: BOOTSTRAP,
};

/** Finds the markers of a library. Null when there is no full library. */
export function findMarkers(library: string | null): LibraryMarkers | null {
  return library === null ? null : (LIBRARY_MARKERS[library] ?? null);
}
