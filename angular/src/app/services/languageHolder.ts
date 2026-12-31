import {Injectable, signal} from '@angular/core';
import {LANGUAGE} from '../model/constants/LANGUAGE';
import {Translation} from '../model/Translation';

@Injectable()
export class LanguageBroadcaster {
  readonly language = signal<keyof Translation>(LANGUAGE.en);

  changeLanguage(language?: keyof Translation) {
    this.language.update(current => language ?? (current === LANGUAGE.en ? LANGUAGE.ru : LANGUAGE.en));
    document.documentElement.lang = this.language();
  }
}
