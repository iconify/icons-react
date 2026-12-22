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
		"content": `<style>.kyl49t2mk {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M7 16v4m6-6v6m6-8v8M3 4v12a4 4 0 0 0 4 4h14M3 11l3.681-3.681a4 4 0 0 1 5.047-.5l.544.362a4 4 0 0 0 5.047-.5L21 3");
}
</style><path class="kyl49t2mk"/>`,
		"fallback": "coolicons:chart-combo-duotone-round",
	});
}

export default Component;
