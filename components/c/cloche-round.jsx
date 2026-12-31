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
		"content": `<style>.s3sadwbrz {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M4 17v-2a8 8 0 1 1 16 0v2Zm6-12a2 2 0 1 0 4 0a2 2 0 0 0-4 0m3 6a4.12 4.12 0 0 1 3 3M3 21h18");
}
</style><path class="s3sadwbrz"/>`,
		"fallback": "coolicons:cloche-round",
	});
}

export default Component;
