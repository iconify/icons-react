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
		"content": `<style>.cuyn6tgcc {
  fill: currentColor;
}

.qq0hnpv4n {
  d: path("m19.707 13.707l-7 7a1 1 0 0 1-1.414 0l-7-7A1 1 0 0 1 4 13V4a1.002 1.002 0 0 1 1.707-.707L12 9.586l6.293-6.293A1 1 0 0 1 20 4v9c0 .265-.105.52-.293.707M18 6.414l-5.293 5.293a1 1 0 0 1-1.414 0L6 6.414v6.172l6 6l6-6Z");
}

.usxpwtqok {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M20 13c0 .265-.105.52-.293.707l-7 7a1 1 0 0 1-1.414 0l-7-7A1 1 0 0 1 4 13V4a1.002 1.002 0 0 1 1.707-.707L12 9.586l6.293-6.293A1 1 0 0 1 20 4Z");
}
</style><g class="cuyn6tgcc"><path class="usxpwtqok"/><path class="qq0hnpv4n"/></g>`,
		"fallback": "coolicons:arrow-badge-down-bulk-sharp",
	});
}

export default Component;
