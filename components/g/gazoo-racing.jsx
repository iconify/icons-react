import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":48,"height":48};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.jwubgac-l {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M15.647 27.25h4.5L19.224 31h-8.5c-1.385 0-2.28-.892-2.008-2l.862-3.5c.273-1.108 1.607-2 2.992-2h8.5M36.33 31l-5.327-3.75h4.75c.831 0 1.651-.613 1.839-1.375l.246-1c.187-.762-.33-1.375-1.162-1.375h-9.5L25.33 31");
}

.oj0ibxbum {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M9.288 14.275L4.5 33.724h34.212L43.5 14.275zm17.106 0l-4.788 19.449");
}
</style><path class="oj0ibxbum"/><path class="jwubgac-l"/>`,
		"fallback": "arcticons:gazoo-racing",
	});
}

export default Component;
