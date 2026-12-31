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
		"content": `<style>.bytjknwlg {
  d: path("M7 12a5 5 0 1 0 10 0a5 5 0 0 0-10 0");
}

.cnfejvb5q {
  stroke-opacity: 0.4;
  d: path("m15 8l.804-4.02a.535.535 0 0 1 .903-.273l3.586 3.586a.535.535 0 0 1-.274.903L16 9m-7 7l-.804 4.02a.535.535 0 0 1-.903.273l-3.586-3.586a.535.535 0 0 1 .274-.903L8 15");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="cnfejvb5q"/><path class="bytjknwlg"/></g>`,
		"fallback": "coolicons:candy-duocolor-round",
	});
}

export default Component;
