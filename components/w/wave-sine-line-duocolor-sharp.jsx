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
		"content": `<style>.ew0v-7bvs {
  stroke-opacity: 0.4;
  d: path("M3 12h18");
}

.nq0fd8vvy {
  d: path("M3 12c2 0 2.5 6 5 6s3-3 4-6s1.5-6 4-6s3 6 5 6");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="ew0v-7bvs"/><path class="nq0fd8vvy"/></g>`,
		"fallback": "coolicons:wave-sine-line-duocolor-sharp",
	});
}

export default Component;
