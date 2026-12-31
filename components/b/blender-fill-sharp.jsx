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
		"content": `<style>.blfqqcuiu {
  fill: currentColor;
  d: path("M20 3a.998.998 0 0 1 .981 1.196L19.23 12.95H8.77L8.18 10H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h8a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1ZM7.18 5H5v3h2.78ZM8 15h12v6a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1Zm6.01 2H14a1 1 0 0 0 0 2h.01a1 1 0 0 0 0-2");
}
</style><path class="blfqqcuiu"/>`,
		"fallback": "coolicons:blender-fill-sharp",
	});
}

export default Component;
