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

.lm2phlbxe {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M11.337 22H8a5 5 0 0 1-5-5v-5.185c0-1.442.622-2.813 1.708-3.763l3.999-3.5a5 5 0 0 1 6.586.001l4 3.499a4.95 4.95 0 0 1 1.298 1.783a1 1 0 0 1-1.197 1.356a5.01 5.01 0 0 0-6.396 4.532a1 1 0 0 1-.165.496a5.02 5.02 0 0 0-.553 4.448A1 1 0 0 1 11.337 22");
}

.vg1w00b1m {
  d: path("M15 16.764V16a3 3 0 1 1 6 0v.764A3 3 0 0 1 19 22h-2a3 3 0 0 1-2-5.236M17 16h2a1 1 0 0 0-2 0");
}
</style><g class="cuyn6tgcc"><path class="lm2phlbxe"/><path class="vg1w00b1m"/></g>`,
		"fallback": "coolicons:house-lock-corner-bulk-round",
	});
}

export default Component;
