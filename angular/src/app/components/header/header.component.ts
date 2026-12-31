import {Component} from '@angular/core';
import {LanguageBroadcaster} from '../../services/languageHolder';
import {InfoService} from '../../services/infoService';
import {LanguageWrapper} from '../../languageWrapper';

@Component({
  standalone: false,
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent extends LanguageWrapper {
  readonly menu = [
    {id: 'projects', en: 'Projects', ru: 'Проекты'},
    {id: 'experience', en: 'Experience', ru: 'Опыт'},
    {id: 'research', en: 'Research', ru: 'Исследования'}
  ];
  readonly page = location.pathname + location.search;
  open = false;

  closeMenu(): void {
    this.open = false;
  }

  constructor(public info: InfoService, public broadcaster: LanguageBroadcaster) {
    super(broadcaster);
  }
}
