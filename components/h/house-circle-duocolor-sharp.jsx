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
		"content": `<style>.is_4m5cif {
  d: path("m12 3l8 7v11H4V10z");
}

.lj5rlt95r {
  stroke-opacity: 0.4;
  d: path("M9 14a3 3 0 1 0 6 0a3 3 0 0 0-6 0");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="lj5rlt95r"/><path class="is_4m5cif"/></g>`,
		"fallback": "coolicons:house-circle-duocolor-sharp",
	});
}

export default Component;
