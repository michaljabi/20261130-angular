import { NgModule, inject } from '@angular/core';
import { FontAwesomeModule, FaIconLibrary } from '@fortawesome/angular-fontawesome';
import {
  faArrowRight,
  faBookOpen,
  faCheck,
  faChild,
  faCircleInfo,
  faClockRotateLeft,
  faEraser,
  faEye,
  faEyeSlash,
  faHand,
  faKey,
  faListUl,
  faScaleBalanced,
  faStar,
  faWandMagicSparkles,
} from '@fortawesome/free-solid-svg-icons';

import { DocLinksComponent } from './doc-links.component';
import { SourceFileComponent } from './source-file.component';

@NgModule({
  imports: [SourceFileComponent, DocLinksComponent, FontAwesomeModule],
  exports: [SourceFileComponent, DocLinksComponent, FontAwesomeModule],
})
export class SharedModule {
  constructor() {
    const library = inject(FaIconLibrary);
    library.addIcons(
      faBookOpen,
      faScaleBalanced,
      faHand,
      faWandMagicSparkles,
      faCheck,
      faArrowRight,
      faChild,
      faCircleInfo,
      faClockRotateLeft,
      faEraser,
      faEye,
      faEyeSlash,
      faKey,
      faListUl,
      faStar,
    );
  }
}
