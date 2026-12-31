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
		"content": `<style>.a38m8ikqw {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M4 15a8 8 0 0 1 16 0v2H4Z");
}

.ft5dv1b6b {
  fill: none;
}

.ni5lt1bim {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M4 17v-2a8 8 0 1 1 16 0v2Zm6-12a2 2 0 1 0 4 0a2 2 0 0 0-4 0m3 6a4.12 4.12 0 0 1 3 3M3 21h18");
}
</style><g class="ft5dv1b6b"><path class="a38m8ikqw"/><path class="ni5lt1bim"/></g>`,
		"fallback": "coolicons:cloche-duotone-sharp",
	});
}

export default Component;
