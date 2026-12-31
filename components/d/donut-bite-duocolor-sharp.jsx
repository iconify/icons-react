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
		"content": `<style>.hzesrwbhg {
  stroke-opacity: 0.4;
  d: path("m18.445 12.592l-1.072.9m-1.731 2.735l-.574 1.494m-3.95.51l-1.543-.927m-3.16-2l.385-1.347m-.198-3.602l-.167-1.591m3.474-2.87l1.279.569");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.p7lr4_bih {
  d: path("M14.631 3.393c-.814 1.69.373 3.66 2.248 3.728c.068 1.875 2.038 3.062 3.728 2.248C22.375 15.153 18.049 21 12 21a9 9 0 1 1 2.631-17.607M9 12a3 3 0 1 0 6 0a3 3 0 0 0-6 0");
}
</style><g class="nrj6p8qat"><path class="hzesrwbhg"/><path class="p7lr4_bih"/></g>`,
		"fallback": "coolicons:donut-bite-duocolor-sharp",
	});
}

export default Component;
