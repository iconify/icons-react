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
		"content": `<style>.dml8hl0tj {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M6 17H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h2m6 0h6a2 2 0 0 1 2 2v6M9 3h7a2 2 0 0 1 2 2v2m0 11v1a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2h7M2 2l20 20");
}

.ft5dv1b6b {
  fill: none;
}

.mh-8fpluo {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M17 17H5a2.003 2.003 0 0 1-2-2V9a2.003 2.003 0 0 1 2-2h2Zm2-10a2.003 2.003 0 0 1 2 2v6l-8-8Z");
}
</style><g class="ft5dv1b6b"><path class="mh-8fpluo"/><path class="dml8hl0tj"/></g>`,
		"fallback": "coolicons:printer-off-duotone",
	});
}

export default Component;
