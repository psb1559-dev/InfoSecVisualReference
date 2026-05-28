import { useLocation } from 'react-router-dom';
import { TopicPage } from '../../components/simulation/TopicPage';
import { allTopicConfigs } from '../../data/topics/index';
import { PlaceholderPage } from '../PlaceholderPage';

export function TopicPageRouter() {
  const { pathname } = useLocation();
  const topicId = pathname.split('/').pop() ?? '';
  const config = allTopicConfigs[topicId];

  if (!config) {
    return <PlaceholderPage />;
  }

  return <TopicPage key={topicId} config={config} />;
}
