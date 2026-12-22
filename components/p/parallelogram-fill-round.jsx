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
		"content": `<style>.qoqnk29lx {
  fill: currentColor;
  d: path("M18.324 19.651A3 3 0 0 1 15.396 22H5a2.604 2.604 0 0 1-2.542-3.169L5.676 4.349A3 3 0 0 1 8.604 2H19a2.604 2.604 0 0 1 2.542 3.169Z");
}
</style><path class="qoqnk29lx"/>`,
		"fallback": "coolicons:parallelogram-fill-round",
	});
}

export default Component;
