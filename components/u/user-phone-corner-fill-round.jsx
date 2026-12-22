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
		"content": `<style>.tjqtl0sot {
  fill: currentColor;
  d: path("M4 7a5 5 0 1 1 10.001.001A5 5 0 0 1 4 7m8 8.34V16a8 8 0 0 0 1.34 4.445A1 1 0 0 1 12.508 22H3a1 1 0 0 1-1-1a6.9 6.9 0 0 1 .782-3.214a6.9 6.9 0 0 1 2.169-2.497a6.9 6.9 0 0 1 3.08-1.22a6.94 6.94 0 0 1 3.299.327a1 1 0 0 1 .67.944m4.293 1.367l-.27-.27a4.01 4.01 0 0 0 3.54 3.54l-.27-.27a.999.999 0 1 1 1.414-1.414l1 1A1 1 0 0 1 22 20v1a1 1 0 0 1-1 1h-1a6 6 0 0 1-6-6v-1a1 1 0 0 1 1-1h1c.265 0 .52.105.707.293l1 1a.999.999 0 1 1-1.414 1.414");
}
</style><path class="tjqtl0sot"/>`,
		"fallback": "coolicons:user-phone-corner-fill-round",
	});
}

export default Component;
