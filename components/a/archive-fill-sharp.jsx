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
		"content": `<style>.trgohdbqq {
  fill: currentColor;
  d: path("M21 3a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Zm-1 8v9a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-9Zm-6 2h-4a1 1 0 0 0 0 2h4a1 1 0 0 0 0-2");
}
</style><path class="trgohdbqq"/>`,
		"fallback": "coolicons:archive-fill-sharp",
	});
}

export default Component;
