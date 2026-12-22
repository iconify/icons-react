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
		"content": `<style>.ac78zwt4g {
  d: path("M9 3h4a1 1 0 0 1 0 2h-1v3a1 1 0 0 1-2 0V5H9a1 1 0 0 1 0-2M2 15v-4a1 1 0 0 1 2 0v1h2a1 1 0 0 1 0 2H4v1a1 1 0 0 1-2 0");
}

.bxii3764t {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M22 11.5v5a2.5 2.5 0 0 1-2.5 2.5H19a2 2 0 0 1-2-2h-2v2a2 2 0 0 1-2 2h-2.382a2 2 0 0 1-1.789-1.106L7.382 17H7a2 2 0 0 1-2-2v-3.586A2 2 0 0 1 5.586 10L8 7.586A2 2 0 0 1 9.414 7h2.968a2 2 0 0 1 1.789 1.106L15.618 11H17a2 2 0 0 1 2-2h.5a2.5 2.5 0 0 1 2.5 2.5");
}

.cuyn6tgcc {
  fill: currentColor;
}
</style><g class="cuyn6tgcc"><path class="bxii3764t"/><path class="ac78zwt4g"/></g>`,
		"fallback": "coolicons:engine-bulk-round",
	});
}

export default Component;
