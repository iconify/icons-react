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
		"content": `<style>.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.okh0m-dnb {
  stroke-opacity: 0.4;
  d: path("M3.354 17.646L6 15a1.414 1.414 0 0 1 2 0l1 1a1.414 1.414 0 0 0 2 0l2-2a2.83 2.83 0 0 1 4 0l3.646 3.646M7 10a1 1 0 1 0 2 0a1 1 0 0 0-2 0");
}

.osfl_dbub {
  d: path("M12 6h5a4 4 0 0 1 4 4v6a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V6a2 2 0 0 1 2-2h5z");
}
</style><g class="nrj6p8qat"><path class="okh0m-dnb"/><path class="osfl_dbub"/></g>`,
		"fallback": "coolicons:folder-image-duocolor-round",
	});
}

export default Component;
