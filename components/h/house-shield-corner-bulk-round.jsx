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
		"content": `<style>.bhdreebvb {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M12.048 22H8a5 5 0 0 1-5-5v-5.185c0-1.442.622-2.813 1.708-3.763l3.999-3.5a5 5 0 0 1 6.586.001l4 3.499a5 5 0 0 1 1.601 2.744A1 1 0 0 1 19.915 12H16a3.984 3.984 0 0 0-4 4v1a6.95 6.95 0 0 0 .916 3.504A1 1 0 0 1 12.048 22");
}

.cuyn6tgcc {
  fill: currentColor;
}

.dsee5hwzl {
  d: path("M14 16a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1c-.001 2.409-1.487 4.011-3.606 4.919a1 1 0 0 1-.788 0C15.487 21.011 14.001 19.409 14 17Z");
}
</style><g class="cuyn6tgcc"><path class="bhdreebvb"/><path class="dsee5hwzl"/></g>`,
		"fallback": "coolicons:house-shield-corner-bulk-round",
	});
}

export default Component;
