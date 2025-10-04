
import { Type } from '@google/genai';
import { RiskCategory, RiskType } from './types';
import { LocationMarkerIcon, EyeIcon, BeakerIcon } from './components/icons/Icons';

export const RISK_TYPES: RiskType[] = [
  {
    id: RiskCategory.Locativo,
    title: 'Riesgo Locativo',
    description: 'Identifica peligros relacionados con las condiciones del lugar de trabajo: suelos, pasillos, escaleras y almacenamiento.',
    icon: LocationMarkerIcon,
    promptTopic: 'riesgos locativos en una oficina o almacén',
  },
  {
    id: RiskCategory.Visual,
    title: 'Riesgo Visual',
    description: 'Encuentra problemas de iluminación, reflejos en pantallas y otros factores que pueden afectar tu salud visual.',
    icon: EyeIcon,
    promptTopic: 'riesgos para la salud visual en un entorno de oficina moderno',
  },
  {
    id: RiskCategory.Biologico,
    title: 'Riesgo Biológico',
    description: 'Detecta peligros relacionados con virus, bacterias y otros agentes biológicos en áreas comunes o laboratorios.',
    icon: BeakerIcon,
    promptTopic: 'riesgos biológicos en un laboratorio o área de descanso de una oficina',
  },
];

export const SCENARIO_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    scenarioTitle: { type: Type.STRING, description: 'Un título corto y atractivo para el escenario, en español.' },
    backgroundImageUrl: { type: Type.STRING, description: 'Una URL de una imagen de fondo de picsum.photos/1024/768 que represente la escena.' },
    risks: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.INTEGER },
          name: { type: Type.STRING, description: 'Nombre corto del riesgo, en español (e.g., "Cable suelto").' },
          description: { type: Type.STRING, description: 'Descripción detallada del riesgo, en español.' },
          prevention: { type: Type.STRING, description: 'Cómo prevenir o mitigar este riesgo, en español.' },
          position: {
            type: Type.OBJECT,
            properties: {
              top: { type: Type.STRING, description: "CSS 'top' en porcentaje (e.g., '45%')." },
              left: { type: Type.STRING, description: "CSS 'left' en porcentaje (e.g., '60%')." },
            },
            required: ['top', 'left'],
          },
          question: {
            type: Type.OBJECT,
            properties: {
              text: { type: Type.STRING, description: 'Texto de una pregunta de opción múltiple, en español.' },
              options: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: 'Un array de 4 strings con las posibles respuestas.',
              },
              correctAnswerIndex: { type: Type.INTEGER, description: 'El índice (0-3) de la respuesta correcta.' },
            },
            required: ['text', 'options', 'correctAnswerIndex'],
          },
        },
        required: ['id', 'name', 'description', 'prevention', 'position', 'question'],
      },
    },
  },
  required: ['scenarioTitle', 'backgroundImageUrl', 'risks'],
};
