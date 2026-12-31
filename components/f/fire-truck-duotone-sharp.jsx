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
		"content": `<style>.a-bq-uljj {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M3 18v-6h11V8h5l2 4v6h-2a2 2 0 1 0-4 0H9a2 2 0 1 0-4 0Zm2 0h1a1 1 0 0 0 2 0h1a2 2 0 1 1-4 0m10 0h1a1 1 0 0 0 2 0h1a2 2 0 1 1-4 0");
}

.fqyd3gzeb {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M5 18a2 2 0 1 0 4 0a2 2 0 0 0-4 0m10 0a2 2 0 1 0 4 0a2 2 0 0 0-4 0M3 8h8m-7 4h6M4 8v4m3-4v4m3-4v4m6-4V6h1v2m-1 0h1m-5-4h1m7 0h1M5 18H3v-6h11V8h5l2 4v6h-2M9 18h6m-1-6h6");
}

.ft5dv1b6b {
  fill: none;
}
</style><g class="ft5dv1b6b"><path class="a-bq-uljj"/><path class="fqyd3gzeb"/></g>`,
		"fallback": "coolicons:fire-truck-duotone-sharp",
	});
}

export default Component;
