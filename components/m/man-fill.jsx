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
		"content": `<style>.rk682dnsw {
  fill: currentColor;
  d: path("M9.236 3.832a3 3 0 1 1 5.527 2.338a3 3 0 0 1-5.527-2.338M15 16v4a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2v-4a2 2 0 0 1-2-2v-2a3 3 0 0 1 3-3h4a3 3 0 0 1 3 3v2a2 2 0 0 1-2 2");
}
</style><path class="rk682dnsw"/>`,
		"fallback": "coolicons:man-fill",
	});
}

export default Component;
