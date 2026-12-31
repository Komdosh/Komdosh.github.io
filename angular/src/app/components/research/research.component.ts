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
    en: 'We changed how each thread picked a queue so fewer threads competed for the same one. In our tests, the new algorithm handled 60% more removals and 20% more insertions per second than the original MultiQueues algorithm.',
    ru: 'Мы изменили алгоритм выбора очереди, чтобы потоки реже мешали друг другу. В наших тестах за секунду удалось извлечь на 60% больше элементов и добавить на 20% больше, чем в исходной версии MultiQueues.'
  };

  constructor(languageBroadcaster: LanguageBroadcaster) {
    super(languageBroadcaster);
  }
}
