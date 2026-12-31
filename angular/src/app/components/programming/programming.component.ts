import {Component} from '@angular/core';
import {LanguageWrapper} from '../../languageWrapper';
import {LanguageBroadcaster} from '../../services/languageHolder';
import {Translation} from '../../model/Translation';

interface ProgrammingLang {
  name: string;
  description: Translation;
  colorNum: string;
  fontSize: number;
}

@Component({
  standalone: false,
  selector: 'app-programming',
  templateUrl: './programming.component.html',
  styleUrls: ['./programming.component.css']
})
export class ProgrammingComponent extends LanguageWrapper {

  sectionName: Translation = {en: 'Programming languages', ru: 'На чём я пишу'};

  programmingLangs: ProgrammingLang[][] = [
    [
      {
        name: 'Kotlin',
        description: {
          en: 'I write backend services in Kotlin with Spring WebFlux and Ktor. I also use it for Android apps.',
          ru: 'Пишу сервисы на Spring WebFlux и Ktor, а ещё приложения для Android.'
        },
        colorNum: '1',
        fontSize: 22
      },
      {
        name: 'Java',
        description: {
          en: 'I used Java to process GPS data and extract information from clinical notes.',
          ru: 'На Java обрабатывал GPS-координаты и извлекал данные из записей врачей.'
        },
        colorNum: '2',
        fontSize: 24
      },
      {
        name: 'C++',
        description: {
          en: 'I used C++ to test how priority queues behave when several threads share them.',
          ru: 'На C++ проверял, как ведут себя очереди с приоритетами при одновременной работе нескольких потоков.'
        },
        colorNum: '3',
        fontSize: 24
      },
    ],
    [
      {
        name: 'Rust',
        description: {
          en: 'My Rust projects include Komnet, Agent Tools and music-chore.',
          ru: 'На Rust написал Komnet, Agent Tools и music-chore.'
        },
        colorNum: '1',
        fontSize: 24
      },
      {
        name: 'Python',
        description: {
          en: 'I use Python for scripts that check changes across Git repositories.',
          ru: 'Пишу на Python скрипты для проверки изменений сразу в нескольких Git-репозиториях.'
        },
        colorNum: '2',
        fontSize: 18
      },
      {
        name: 'SQL',
        description: {
          en: 'At Tabula I worked on running data pipelines as SQL queries.',
          ru: 'В Tabula занимался выполнением пайплайнов в виде SQL-запросов.'
        },
        colorNum: '3',
        fontSize: 24
      },
    ],
    [
      {
        name: 'JS/TS',
        description: {
          en: 'I built web apps in Angular and React. This site runs on Angular.',
          ru: 'Делал веб-приложения на Angular и React. Этот сайт тоже на Angular.'
        },
        colorNum: '1',
        fontSize: 22
      },
      {
        name: 'Swift',
        description: {
          en: 'I use Swift for iOS development.',
          ru: 'Использую Swift для разработки под iOS.'
        },
        colorNum: '2',
        fontSize: 22
      },
      {
        name: 'Caché',
        description: {
          en: 'I worked with InterSystems Caché and IRIS on healthcare projects.',
          ru: 'Работал с InterSystems Caché и IRIS в медицинских проектах.'
        },
        colorNum: '3',
        fontSize: 20
      },
    ],
  ];

  constructor(languageBroadcaster: LanguageBroadcaster) {
    super(languageBroadcaster);
  }

  trackByFn(index: number, item: ProgrammingLang) {
    if (item == null) {
      return null;
    }
    return item.name;
  }
}

