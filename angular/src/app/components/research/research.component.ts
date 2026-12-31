import {Component} from '@angular/core';
import {LanguageWrapper} from '../../languageWrapper';
import {LanguageBroadcaster} from '../../services/languageHolder';

@Component({
  standalone: false,
  selector: 'app-research',
  templateUrl: './research.component.html',
  styleUrls: ['./research.component.css']
})
export class ResearchComponent extends LanguageWrapper {
  title = {en: 'Research', ru: 'Исследования'};
  background = {
    en: "I earned my master's in computer science at LETI in St. Petersburg. Alexey Paznikov and I worked on a priority queue that many threads could use at once.",
    ru: 'Я окончил магистратуру СПбГЭТУ «ЛЭТИ». Вместе с Алексеем Пазниковым мы исследовали, как ускорить работу очереди с приоритетами, когда к ней одновременно обращаются несколько потоков.'
  };
  result = {
    en: 'We changed how each thread picked a queue so fewer threads competed for the same one.',
    ru: 'Мы изменили алгоритм выбора очереди, чтобы потоки реже мешали друг другу.'
  };

  constructor(languageBroadcaster: LanguageBroadcaster) {
    super(languageBroadcaster);
  }
}
