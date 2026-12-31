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
		"content": `<style>.i3xtc1e1x {
  fill: currentColor;
  d: path("M11 2h2c1.298 0 2.451.838 2.854 2.072A5.01 5.01 0 0 1 20 9v3.53a1 1 0 0 1-.501.867a3 3 0 0 0-.624.478l-1.293 1.293a1 1 0 0 1-1.175.177a3.006 3.006 0 0 0-3.532 4.78l.168.168A1 1 0 0 1 12.336 22H9a5 5 0 0 1-5-5V9a5.006 5.006 0 0 1 4.146-4.928A3.005 3.005 0 0 1 11 2m-.001 4H13a.999.999 0 0 0 .865-1.5A1 1 0 0 0 13 4h-2a1 1 0 0 0-.001 2m4.708 11.293L17 18.586l3.293-3.293a.999.999 0 1 1 1.414 1.414l-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414");
}
</style><path class="i3xtc1e1x"/>`,
		"fallback": "coolicons:clipboard-check-corner-fill-round",
	});
}

export default Component;
