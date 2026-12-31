import {Component} from '@angular/core';
import {LanguageWrapper} from '../../languageWrapper';
import {LanguageBroadcaster} from '../../services/languageHolder';
import {Translation} from '../../model/Translation';

@Component({
  standalone: false,
  selector: 'app-personal-info',
  templateUrl: './personalInfo.component.html',
  styleUrls: ['./personalInfo.component.css']
})
export class PersonalInfoComponent extends LanguageWrapper {

  sectionName: Translation = {en: 'About me', ru: 'Обо мне'};
  name: Translation = {en: 'Andrey Tabakov', ru: 'Андрей Табаков'};
  position: Translation = {en: 'Head of Engineering at Lookstream', ru: 'Руководитель разработки в Lookstream'};

  about: Translation[] = [
    {
      en: 'My team and I launched Lookstream, a social network with shopping built in. Before that I was CTO at Tabula.io. We built a visual editor that let people combine data from different sources without writing SQL.',
      ru: 'Мы с командой запустили Lookstream. Это соцсеть, в которой можно покупать товары прямо в приложении. До этого я был CTO в Tabula.io. Там мы сделали визуальный редактор, в котором можно было объединять данные из разных источников без единой строчки SQL.'
    },
    {
      en: 'At work I mostly write Kotlin. In my spare time I wrote Komnet in Rust so Codex and Claude Code could talk to each other over Git.',
      ru: 'На работе я пишу в основном на Kotlin. В свободное время написал на Rust утилиту Komnet, чтобы Codex и Claude Code могли переписываться через Git.'
    }
  ];

  constructor(languageBroadcaster: LanguageBroadcaster) {
    super(languageBroadcaster);
  }
}
