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
		"content": `<style>.ndc6fbctk {
  fill: currentColor;
  d: path("M13 2c1.298 0 2.451.838 2.854 2.072A5.01 5.01 0 0 1 20 9v8a5 5 0 0 1-1.464 3.536A5 5 0 0 1 15 22H9a5 5 0 0 1-5-5V9a5.006 5.006 0 0 1 4.146-4.928A3.005 3.005 0 0 1 11 2Zm0 2h-2a1 1 0 0 0 0 2h2a1 1 0 0 0 0-2m-2 10.586l-1.293-1.293a.999.999 0 1 0-1.414 1.414l2 2a1 1 0 0 0 1.414 0l4-4a.999.999 0 1 0-1.414-1.414Z");
}
</style><path class="ndc6fbctk"/>`,
		"fallback": "coolicons:clipboard-check-fill-round",
	});
}

export default Component;
