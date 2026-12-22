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
		"content": `<style>.dgaui2van {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M19 11h-3a4.984 4.984 0 0 0-5 5v1a7.7 7.7 0 0 0 .567 3v1H9a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4h4l6 6Zm-4-3h2l-4-4v2a2.003 2.003 0 0 0 2 2m6 8v1c-.002 1.994-1.259 3.253-3 4c-1.741-.747-2.998-2.006-3-4v-1a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1");
}

.ft5dv1b6b {
  fill: none;
}

.nsb3azbrs {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13 3H9a4 4 0 0 0-4 4v10a4 4 0 0 0 4 4h2.567M19 11V9m-6-6l6 6m-6-6v4a2 2 0 0 0 2 2h4m-1 6h2a1 1 0 0 1 1 1v1c0 2-1.25 3.25-3 4c-1.75-.75-3-2-3-4v-1a1 1 0 0 1 1-1z");
}
</style><g class="ft5dv1b6b"><path class="dgaui2van"/><path class="nsb3azbrs"/></g>`,
		"fallback": "coolicons:file-shield-corner-duotone-round",
	});
}

export default Component;
