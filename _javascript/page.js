import { basic, initSidebar } from './modules/layouts';
import {
  loadImg,
  imgPopup,
  initClipboard,
  loadMermaid,
  initVideos
} from './modules/components';

loadImg();
imgPopup();
initSidebar();
initClipboard();
loadMermaid();
initVideos();
basic();
