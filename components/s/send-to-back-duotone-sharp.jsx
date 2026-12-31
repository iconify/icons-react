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

.hfhk31zbd {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 3h7v7H3Zm11 11h7v7h-7Zm0-6h2v2m-6 6H8v-2");
}

.u6e-5obju {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M3 3h7v7H3Zm11 11h7v7h-7Z");
}
</style><g class="ft5dv1b6b"><path class="u6e-5obju"/><path class="hfhk31zbd"/></g>`,
		"fallback": "coolicons:send-to-back-duotone-sharp",
	});
}

export default Component;
