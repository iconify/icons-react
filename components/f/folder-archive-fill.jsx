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
		"content": `<style>.zfchxacpt {
  fill: currentColor;
  d: path("M2 20V6a3 3 0 0 1 3-3h5c.265 0 .52.105.707.293L12.414 5H19a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3h-6a1 1 0 0 1-1-1v-3a4 4 0 0 0-8-.003V20a1 1 0 0 1-2 0M6.01 6H6a1 1 0 0 0 0 2h.01a1 1 0 0 0 0-2m2 2H8a1 1 0 0 0 0 2h.01a1 1 0 0 0 0-2m-2 2H6a1 1 0 0 0 0 2h.01a1 1 0 0 0 0-2M11 17v2a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-2a3 3 0 1 1 6 0m-4 0v2h2v-2a1 1 0 0 0-2 0");
}
</style><path class="zfchxacpt"/>`,
		"fallback": "coolicons:folder-archive-fill",
	});
}

export default Component;
