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
		"content": `<style>.k8k5xbcwl {
  stroke-opacity: 0.4;
  d: path("M6 11v6m4-6v6m4-6v6m4-6v6");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.wqvqcp3qm {
  d: path("M12 7H5c-.458 0-.591-.626-.172-.812l5.547-2.466a4 4 0 0 1 3.25 0l5.547 2.466c.42.186.286.812-.172.812zM3 21h18");
}
</style><g class="nrj6p8qat"><path class="k8k5xbcwl"/><path class="wqvqcp3qm"/></g>`,
		"fallback": "coolicons:bank-duocolor-round",
	});
}

export default Component;
