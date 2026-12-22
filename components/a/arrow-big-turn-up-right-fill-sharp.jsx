import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.c7l-nbc6s {
  fill: currentColor;
  d: path("M11 7h1V3a1.002 1.002 0 0 1 1.707-.707l8 8a1 1 0 0 1 0 1.414l-8 8A1 1 0 0 1 12 19v-4h-1c-1.381.001-2.748 1.163-3.668 2.082q-1.555 1.555-3.5 4.473a1 1 0 0 1-1.824-.679c.232-1.858.529-3.714.992-5.529C4.048 11.236 6.075 7.002 11 7");
}
</style><path class="c7l-nbc6s"/>`,
		"fallback": "coolicons:arrow-big-turn-up-right-fill-sharp",
	});
}

export default Component;
