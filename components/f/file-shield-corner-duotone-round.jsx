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

.wb0vm9u3m {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13 3H9a4 4 0 0 0-4 4v10a4 4 0 0 0 4 4h2.567M19 11V9m-6-6l6 6m-6-6v4a2 2 0 0 0 2 2h4m-1 6q1 1 2 1a1 1 0 0 1 1 1c0 2-1.25 3.25-3 4c-1.75-.75-3-2-3-4a1 1 0 0 1 1-1q1 0 2-1");
}

.ynquq0x7g {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M19 11.119a4.02 4.02 0 0 0-3.514.762a1 1 0 0 1-.438.204A4.99 4.99 0 0 0 11 16.986a7.7 7.7 0 0 0 .567 3.028V21H9a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4h4l6 6ZM15 8h2l-4-4v2a2.003 2.003 0 0 0 2 2m3 7c.533.533 1.218 1 2 1a1 1 0 0 1 1 1c-.002 1.994-1.259 3.253-3 4c-1.741-.747-2.998-2.006-3-4a1 1 0 0 1 1-1c.782 0 1.467-.467 2-1");
}
</style><g class="ft5dv1b6b"><path class="ynquq0x7g"/><path class="wb0vm9u3m"/></g>`,
		"fallback": "coolicons:file-shield-corner-duotone-round",
	});
}

export default Component;
