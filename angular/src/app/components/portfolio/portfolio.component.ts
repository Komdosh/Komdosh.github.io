import {Component} from '@angular/core';
import {LanguageWrapper} from '../../languageWrapper';
import {LanguageBroadcaster} from '../../services/languageHolder';
import {Translation} from '../../model/Translation';
import {environment} from '../../../environments/environment';

@Component({
  standalone: false,
  selector: 'app-portfolio',
  templateUrl: './portfolio.component.html',
  styleUrls: ['./portfolio.component.css']
})
export class PortfolioComponent extends LanguageWrapper {

  sectionName: Translation = {en: 'Portfolio', ru: 'Портфолио'};

  baseHref = environment.baseHref;
  portfolioImagesPath = `${this.baseHref}/assets/images/portfolio`;

  images: string[] = [];

  constructor(languageBroadcaster: LanguageBroadcaster) {
    super(languageBroadcaster);
    this.createImagesList();
  }

  createImagesList() {
    const imgNums = [11,  10, 9, 7, 8, 6, 2, 3, 12, 4];
    const imgLength = imgNums.length;

    for (let i = 0; i < imgLength; ++i) {
      this.images.push(
        `${this.portfolioImagesPath}/${imgNums[i]}.jpg`
      );
    }
  }
}

