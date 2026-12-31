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
		"content": `<style>.sqqzz4bhe {
  fill: currentColor;
  d: path("M18 3a2.64 2.64 0 0 1 2.588 3.157L19.23 12.95H8.77L8.18 10H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3h6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1ZM7.412 6.157A2.6 2.6 0 0 1 7.438 5H6a.997.997 0 0 0-1 1v1a.997.997 0 0 0 1 1h1.78ZM19.829 15c.114.321.172.659.171 1v3a3 3 0 0 1-3 3h-6a3 3 0 0 1-3-3v-3a3 3 0 0 1 .171-1Zm-5.819 2H14a1 1 0 0 0 0 2h.01a1 1 0 0 0 0-2");
}
</style><path class="sqqzz4bhe"/>`,
		"fallback": "coolicons:blender-fill-round",
	});
}

export default Component;
