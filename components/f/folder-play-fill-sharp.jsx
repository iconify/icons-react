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
		"content": `<style>.wge0lxmdh {
  fill: currentColor;
  d: path("M10 3c.265 0 .52.105.707.293L12.414 5H21a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Zm5.979 9.122l-5.5-3A1 1 0 0 0 9 10v6a1 1 0 0 0 1.479.878l5.5-3a1 1 0 0 0 0-1.756");
}
</style><path class="wge0lxmdh"/>`,
		"fallback": "coolicons:folder-play-fill-sharp",
	});
}

export default Component;
