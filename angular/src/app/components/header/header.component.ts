import {Component} from '@angular/core';
import {LanguageBroadcaster} from '../../services/languageHolder';
import {InfoService} from '../../services/infoService';
import {LanguageWrapper} from '../../languageWrapper';
import {Translation} from '../../model/Translation';

@Component({
  standalone: false,
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent extends LanguageWrapper {
  menu: Array<{name: {ru: string, en: string}, navSection: string}> = [
    {
      name: {en: 'About me', ru: 'Обо мне'},
      navSection: 'about',
    },
    {
      name: {en: 'Experience', ru: 'Опыт'},
      navSection: 'experience',
    },
    {
      name: {en: 'Projects', ru: 'Проекты'},
      navSection: 'projects',
    },
    {
      name: {en: 'Programming', ru: 'Программирование'},
      navSection: 'programming',
    },
    {
      name: {en: 'Skills', ru: 'Навыки'},
      navSection: 'skills',
    }
  ];
  nickname: string;

  flagIconsClasses: Translation = {en: 'flag-icon-ru', ru: 'flag-icon-gb'};

  constructor(infoService: InfoService, private languageBroadcaster: LanguageBroadcaster) {
    super(languageBroadcaster);
    this.nickname = infoService.getNickname();
  }

  changeLanguage() {
    this.languageBroadcaster.changeLanguage();
  }

}
