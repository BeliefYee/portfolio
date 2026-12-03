import { existsSync } from 'node:fs';
import path from 'node:path';
import { factorypickScreenGroups } from '@/data/factorypick-screens';
import ProjectVisual from './ProjectVisual';
import ScreenGallery from './ScreenGallery';

export default function FactoryPickScreens() {
  const available = (file: string) => existsSync(path.join(process.cwd(), 'public', 'images', 'factorypick', file));
  const groups = factorypickScreenGroups.filter(group => available(group.screen.file)).map(group => ({
    ...group, modals: group.modals.filter(screen => available(screen.file)),
  }));
  // Keep the existing illustration until original screenshots are supplied.
  return groups.length ? <ScreenGallery groups={groups} /> : <ProjectVisual kind="factorypick" />;
}
