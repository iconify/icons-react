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
		"content": `<style>.dz64or05g {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M20 7H4c-.1 0-.187-.07-.208-.168a.21.21 0 0 1 .122-.238l7.274-3.233a2 2 0 0 1 1.624 0l7.274 3.233c.092.041.142.14.122.238A.21.21 0 0 1 20 7M5 21v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3Z");
}

.ft5dv1b6b {
  fill: none;
}

.zo037n5kz {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 7H4c-.23 0-.296-.313-.086-.406l7.274-3.233a2 2 0 0 1 1.624 0l7.274 3.233c.21.093.143.406-.086.406zM5 21v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3M3 21h18M7 7v10m5-10v10m5-10v10");
}
</style><g class="ft5dv1b6b"><path class="dz64or05g"/><path class="zo037n5kz"/></g>`,
		"fallback": "coolicons:courthouse-duotone",
	});
}

export default Component;
