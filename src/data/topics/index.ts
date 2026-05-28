import type { TopicConfig } from '../../components/simulation/TopicPage';
import { systemTopics } from './systemTopics';
import { networkTopics } from './networkTopics';
import { appSecTopics } from './appSecTopics';
import { generalTopics } from './generalTopics';
import { managementTopics } from './managementTopics';
import { practicalTopics } from './practicalTopics';

export const allTopicConfigs: Record<string, TopicConfig> = {
  ...systemTopics,
  ...networkTopics,
  ...appSecTopics,
  ...generalTopics,
  ...managementTopics,
  ...practicalTopics,
};

export type { TopicConfig };
