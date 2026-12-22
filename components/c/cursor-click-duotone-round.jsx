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
		"content": `<style>.ft5dv1b6b {
  fill: none;
}

.m_4dyttbb {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m11 11l9 3l-4 2l-2 4zm-5 0H3m8-5V3M7 7L5 5m10 2l2-2M7 15l-2 2");
}

.q3gzrwbmd {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m11 11l9 3l-4 2l-2 4Z");
}
</style><g class="ft5dv1b6b"><path class="q3gzrwbmd"/><path class="m_4dyttbb"/></g>`,
		"fallback": "coolicons:cursor-click-duotone-round",
	});
}

export default Component;
