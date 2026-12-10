import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":20,"height":20};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.z5x3racma {
  fill: currentColor;
  d: path("M14 2a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H8a3 3 0 0 1-2.826-2H8a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3H5a3 3 0 0 1 3-3zm-4 11a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V9.5h9zM8 6a2 2 0 0 1 2 2v.5H1V8a2 2 0 0 1 2-2z");
}
</style><path class="z5x3racma"/>`,
		"fallback": "fluent:window-rectangle-portrait-20-filled",
	});
}

export default Component;
