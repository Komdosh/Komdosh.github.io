import {Component} from '@angular/core';
import {InfoService} from '../../services/infoService';
import {LanguageBroadcaster} from '../../services/languageHolder';
import {LanguageWrapper} from '../../languageWrapper';

@Component({
  standalone: false,
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css']
})
export class FooterComponent extends LanguageWrapper {
  email: string;
  phone: string;

  constructor(infoService: InfoService, languageBroadcaster: LanguageBroadcaster) {
    super(languageBroadcaster);
    this.email = infoService.getEmail();
    this.phone = infoService.getPhone();
  }
}

