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
		"content": `<style>.fy8m2l4ix {
  stroke-opacity: 0.4;
  d: path("M10 12a1 1 0 0 0-1 1v.586a1 1 0 0 1-.293.707L8.5 14.5a.707.707 0 0 0 0 1l.207.207a1 1 0 0 1 .293.707V17a1 1 0 0 0 1 1m4-6a1 1 0 0 1 1 1v.586a1 1 0 0 0 .293.707l.207.207a.707.707 0 0 1 0 1l-.207.207a1 1 0 0 0-.293.707V17a1 1 0 0 1-1 1");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.tfi6fcbzc {
  d: path("M13 3H9a4 4 0 0 0-4 4v10a4 4 0 0 0 4 4h6a4 4 0 0 0 4-4V9m-6-6l6 6m-6-6v4a2 2 0 0 0 2 2h4");
}
</style><g class="nrj6p8qat"><path class="fy8m2l4ix"/><path class="tfi6fcbzc"/></g>`,
		"fallback": "coolicons:file-braces-duocolor-round",
	});
}

export default Component;
