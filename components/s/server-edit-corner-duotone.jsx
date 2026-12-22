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

.ms2awnbrs {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 4h7a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm-2 16H5a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2h6.344M7 7zm0 10zm7 4v-3l3.293-3.293a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414L17 21z");
}

.qq1sagbuw {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M19 4a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm-7.832 11.168A4 4 0 0 0 10 18v2H5a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2h6.344v1ZM14 18l3.293-3.293a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414L17 21h-3Z");
}
</style><g class="ft5dv1b6b"><path class="qq1sagbuw"/><path class="ms2awnbrs"/></g>`,
		"fallback": "coolicons:server-edit-corner-duotone",
	});
}

export default Component;
