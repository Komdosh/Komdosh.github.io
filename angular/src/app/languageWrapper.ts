import {LanguageBroadcaster} from './services/languageHolder';

export class LanguageWrapper {
  constructor(private readonly languages: LanguageBroadcaster) {}

  get language() {
    return this.languages.language();
  }
}
