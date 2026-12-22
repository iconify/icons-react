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
		"content": `<style>.dm8ysm3vt {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 6h9v14H3V4h7zm-2 9a1 1 0 1 0 2 0a1 1 0 0 0-2 0m2 0v-5l3 1");
}
</style><path class="dm8ysm3vt"/>`,
		"fallback": "coolicons:folder-music-note-sharp",
	});
}

export default Component;
