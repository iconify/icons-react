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
		"content": `<style>.a-jg4ubpk {
  d: path("M3 12a9 9 0 1 0 18 0a9 9 0 0 0-18 0m9-9v2m9 7h-2m-7 9v-2m-9-7h2");
}

.dgdkzmwvk {
  stroke-opacity: 0.4;
  d: path("m15 13l-5 1l1-5");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="dgdkzmwvk"/><path class="a-jg4ubpk"/></g>`,
		"fallback": "coolicons:compass-down-left-duocolor-sharp",
	});
}

export default Component;
