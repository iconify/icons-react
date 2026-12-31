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
		"content": `<style>.ddck8qbwu {
  stroke-opacity: 0.4;
  d: path("M15 21a3 3 0 0 1 0-6m3 0a3 3 0 0 1 0 6m-3-3h3");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.svg-ct3dl {
  d: path("M13 3H9a4 4 0 0 0-4 4v10a4 4 0 0 0 3.02 3.879M19 11V9m-6-6l6 6m-6-6v4a2 2 0 0 0 2 2h4");
}
</style><g class="nrj6p8qat"><path class="ddck8qbwu"/><path class="svg-ct3dl"/></g>`,
		"fallback": "coolicons:file-link-corner-duocolor-round",
	});
}

export default Component;
