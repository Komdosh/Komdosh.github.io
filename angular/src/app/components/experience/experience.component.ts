import {Component} from '@angular/core';
import {LanguageWrapper} from '../../languageWrapper';
import {LanguageBroadcaster} from '../../services/languageHolder';
import {Translation} from '../../model/Translation';

interface Company {
  name: string;
  role: Translation;
  period: Translation;
  description: Translation;
}

@Component({
  standalone: false,
  selector: 'app-experience',
  templateUrl: './experience.component.html',
  styleUrls: ['./experience.component.css']
})
export class ExperienceComponent extends LanguageWrapper {

  sectionName: Translation = {en: 'Experience', ru: 'Опыт'};
  companies: Company[] = [
    {
      name: 'Lookstream',
      role: {en: 'Head of Engineering', ru: 'Руководитель разработки'},
      period: {en: 'Since February 2026', ru: 'С февраля 2026 года'},
      description: {
        en: 'I designed the backend and built the infrastructure for Lookstream. Around 40 Kotlin services power the app, including the feed, messaging and shopping.',
        ru: 'Спроектировал бэкенд и собрал инфраструктуру Lookstream. В приложении около 40 сервисов на Kotlin. Среди них лента, личные сообщения и покупки.'
      }
    },
    {
      name: 'Tabula.io',
      role: {en: 'Lead Software Engineer, then CTO', ru: 'Ведущий разработчик, затем CTO'},
      period: {en: 'July 2021 to December 2025', ru: 'С июля 2021 по декабрь 2025'},
      description: {
        en: 'I wrote the server that let several people edit the same data pipeline in real time. I also worked on the engine that ran their pipeline as SQL, locally or in the cloud.',
        ru: 'Написал сервер для совместной работы над данными. Несколько человек могли одновременно редактировать один пайплайн. Ещё работал над движком, который выполнял этот пайплайн в виде SQL-запросов локально или в облаке.'
      }
    },
    {
      name: 'Aluna Health',
      role: {en: 'Software Engineer, then Lead Software Engineer', ru: 'Разработчик, затем ведущий разработчик'},
      period: {en: 'November 2017 to July 2021', ru: 'С ноября 2017 по июль 2021'},
      description: {
        en: 'I was the first developer on the project and later led a team of four. I wrote software that extracted data from clinical notes and built an editor where doctors set their own rules for patient recommendations.',
        ru: 'Сначала я был единственным разработчиком, потом руководил командой из четырёх человек. Научил систему извлекать данные из медицинских записей. В редакторе, который я написал, врачи сами задавали правила для выдачи рекомендаций.'
      }
    }
  ];

  earlier: Translation = {
    en: 'At Siemens I helped build software for planning power grids. At Biarum I mapped road traffic using GPS data and worked on the benefits enrollment system for PrismHR.',
    ru: 'В Siemens участвовал в разработке программы для проектирования электросетей. В Biarum строил карты дорожного движения по GPS-данным и работал над системой выбора льгот для сотрудников в PrismHR.'
  };

  constructor(languageBroadcaster: LanguageBroadcaster) {
    super(languageBroadcaster);
  }

  trackByFn(index: number, item: Company) {
    if (item == null) {
      return null;
    }
    return item.name;
  }
}
