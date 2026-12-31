import {Component} from '@angular/core';
import {LanguageWrapper} from '../../languageWrapper';
import {LanguageBroadcaster} from '../../services/languageHolder';
import {InfoService} from '../../services/infoService';
import {LinksToConnect} from '../../model/LinksToConnect';

@Component({
  standalone: false,
  selector: 'app-social',
  templateUrl: './social.component.html',
  styleUrls: ['./social.component.css']
})
export class SocialComponent extends LanguageWrapper {
  linksToConnect: Array<LinksToConnect>;

  constructor(infoService: InfoService, languageBroadcaster: LanguageBroadcaster) {
    super(languageBroadcaster);
    this.linksToConnect = infoService.getLinksToConnect();
  }
}

