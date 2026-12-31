import {Component} from '@angular/core';
import {LanguageWrapper} from '../../languageWrapper';
import {LanguageBroadcaster} from '../../services/languageHolder';
import {Translation} from '../../model/Translation';

interface Company {
  name: string;
  role: Translation;
  period: Translation;
  description: Translation;
  website?: string;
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
        en: 'We are building a social network where people can also shop and message each other. I lead the backend, mobile, web, infrastructure and QA teams. I design the services and manage our Kubernetes deployments.',
        ru: 'Руковожу разработкой бэкенда, мобильных приложений и веба, отвечаю за инфраструктуру и тестирование. В одном приложении мы объединяем соцсеть, покупки и переписку. Проектирую сервисы, пишу на Kotlin и занимаюсь развёртыванием в Kubernetes.'
      }
    },
    {
      name: 'Tabula.io',
      role: {en: 'Lead Software Engineer, then CTO', ru: 'Ведущий разработчик, затем CTO'},
      period: {en: 'July 2021 to December 2025', ru: 'С июля 2021 по декабрь 2025'},
      description: {
        en: 'I worked on the SQL engine behind the visual editor. I also wrote the server that let several people edit a pipeline together in real time. We used Kotlin and Ktor for the backend. I managed the AWS infrastructure with Terraform.',
        ru: 'Работал над движком, который выполнял собранные в редакторе пайплайны с помощью SQL. Написал сервер, который позволял нескольким людям одновременно редактировать один пайплайн. Бэкенд писали на Kotlin и Ktor. Инфраструктуру в AWS я описывал в Terraform.'
      }
    },
    {
      name: 'Aluna Health',
      role: {en: 'Software Engineer, then Lead Software Engineer', ru: 'Разработчик, затем ведущий разработчик'},
      period: {en: 'November 2017 to July 2021', ru: 'С ноября 2017 по июль 2021'},
      description: {
        en: 'I was the only developer when we started Aluna. Later I led a team of four developers. I wrote software to extract information from clinical notes and built an editor where doctors could set rules for recommendations based on patient records.',
        ru: 'Начинал проект один, потом руководил командой из четырёх разработчиков. Написал алгоритм, который извлекал данные из записей врачей. Сделал редактор, в котором врачи сами задавали правила для рекомендаций на основе медкарты пациента.'
      },
      website: 'https://www.alunahealth.com/'
    },
    {
      name: 'Biarum',
      role: {en: 'Backend and full-stack developer', ru: 'Бэкенд-разработчик, затем фулстек-разработчик'},
      period: {en: 'July 2017 to July 2021', ru: 'С июля 2017 по июль 2021'},
      description: {
        en: 'I worked on healthcare and road traffic projects. I used Java and PostGIS to process GPS data, displayed the results on maps with Leaflet and automated PowerPoint reports with Apache POI.',
        ru: 'Работал над медицинскими проектами и анализом дорожного движения. Обрабатывал GPS-координаты на Java с помощью PostGIS, выводил результаты на карту в Leaflet и автоматизировал подготовку отчётов в PowerPoint с помощью Apache POI.'
      }
    },
    {
      name: 'PrismHR',
      role: {en: 'Full-stack developer at Biarum', ru: 'Фулстек-разработчик в Biarum'},
      period: {en: 'May 2019 to February 2020', ru: 'С мая 2019 по февраль 2020'},
      description: {
        en: 'I worked remotely on the forms employees use to choose their benefits. We moved them from AngularJS to React, with GraphQL and Node.js on AWS Lambda. I checked how each old form worked and carried its logic over to the new one.',
        ru: 'Удалённо работал над формами, в которых сотрудники выбирают льготы. Переносили их с AngularJS на React, а на сервере использовали GraphQL и Node.js в AWS Lambda. Я разбирался, как работает каждая старая форма, и переносил её логику в новую.'
      },
      website: 'https://www.prismhr.com/'
    },
    {
      name: 'Siemens',
      role: {en: 'Java developer intern', ru: 'Стажёр по Java'},
      period: {en: 'July 2016 to July 2017', ru: 'С июля 2016 по июль 2017'},
      description: {
        en: 'A colleague and I ported a rail traffic algorithm from Python to Java. On my second project I helped design and build an application for planning low and medium voltage power networks using Spring, AngularJS and PostgreSQL.',
        ru: 'Мы с коллегой перенесли с Python на Java алгоритм для системы управления железнодорожным движением. На втором проекте с нуля делали приложение для проектирования электросетей низкого и среднего напряжения на Spring, AngularJS и PostgreSQL.'
      },
      website: 'https://www.siemens.com/global/en.html'
    }
  ];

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
