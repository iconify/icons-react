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
		"content": `<style>.aj_6z9bda {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M9.25 13.5c0-1.049 1.231-1.9 2.75-1.9s2.75.851 2.75 1.9s-1.231 1.9-2.75 1.9s-2.75-.851-2.75-1.9");
}

.ft5dv1b6b {
  fill: none;
}

.s-k2o5okv {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M4.6 21c0-1.1-.7-1.7-.7-3.1s1-1.6 1-2.8s-1.7-1.7-1.7-3.8c0-1.9.9-3.2 1.8-3.8V4.75C5 3.8 5.8 3 6.75 3s1.75.8 1.75 1.75V7c1-.6 2.2-1 3.5-1s2.5.4 3.5 1V4.75c0-.95.8-1.75 1.75-1.75S19 3.8 19 4.75V7.5c.9.6 1.8 1.9 1.8 3.8c0 2.1-1.7 2.6-1.7 3.8s1 1.4 1 2.8s-.7 2-.7 3.1M7.25 10.5h.01m9.49 0h.01m-7.51 3c0 1.05 1.231 1.9 2.75 1.9s2.75-.85 2.75-1.9s-1.231-1.9-2.75-1.9s-2.75.85-2.75 1.9");
}
</style><g class="ft5dv1b6b"><path class="aj_6z9bda"/><path class="s-k2o5okv"/></g>`,
		"fallback": "coolicons:ollama-duotone-round",
	});
}

export default Component;
