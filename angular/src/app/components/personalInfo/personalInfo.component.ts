import {Component} from '@angular/core';
import {LanguageWrapper} from '../../languageWrapper';
import {LanguageBroadcaster} from '../../services/languageHolder';

@Component({
  standalone: false,
  selector: 'app-personal-info',
  templateUrl: './personalInfo.component.html',
  styleUrls: ['./personalInfo.component.css']
})
export class PersonalInfoComponent extends LanguageWrapper {
  name = {en: 'Andrey Tabakov', ru: 'Андрей Табаков'};
  position = {en: 'Head of Engineering at Lookstream', ru: 'Руководитель разработки в Lookstream'};
  about = {
    en: 'My team and I launched Lookstream. Before that I was CTO at Tabula.io. I build distributed systems in Kotlin and open source tools in Rust.',
    ru: 'Мы с командой запустили Lookstream. До этого я был CTO в Tabula.io. На Kotlin пишу распределённые системы, на Rust делаю проекты с открытым кодом.'
  };

  constructor(languageBroadcaster: LanguageBroadcaster) {
    super(languageBroadcaster);
  }
}
