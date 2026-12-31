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
      en: "I started out as a Java intern at Siemens in 2016. Now I lead engineering at Lookstream. I still write code, mostly in Kotlin.",
      ru: 'В 2016 году я пришёл в Siemens на стажировку по Java. Сейчас руковожу разработкой в Lookstream. Сам тоже пишу код, в основном на Kotlin.'
    },
    {
      en: "Say we change the format of an event in one service. Which other services read it? What breaks if we deploy them in the wrong order? I built tools to trace those dependencies so I could stop looking through dozens of repositories by hand.",
      ru: 'Допустим, мы поменяли формат события в одном сервисе. Кто его читает? Что сломается, если выкатить сервисы не в том порядке? Чтобы каждый раз не искать ответы вручную в десятках репозиториев, я написал инструменты, которые находят эти зависимости.'
    },
    {
      en: "Before Lookstream I was CTO at Tabula.io. We built a visual editor for data pipelines. You could put a pipeline together without writing SQL, then run it locally or in the cloud.",
      ru: 'До Lookstream я был CTO в Tabula.io. Мы делали визуальный редактор для обработки данных. Можно было собрать пайплайн без единой строчки SQL и запустить его локально или в облаке.'
    },
    {
      en: "I have a master's degree in computer science from LETI in St. Petersburg. I studied how to speed up priority queues when several threads access the same queue at once.",
      ru: 'Окончил магистратуру СПбГЭТУ «ЛЭТИ» по направлению «Информатика и вычислительная техника». Исследовал, как ускорить работу очереди с приоритетами, когда к ней одновременно обращаются несколько потоков.'
    }
  ];

  constructor(languageBroadcaster: LanguageBroadcaster) {
    super(languageBroadcaster);
  }
}
