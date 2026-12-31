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
		"content": `<style>.o3dt8uomw {
  fill: currentColor;
  d: path("M21 9a1 1 0 0 1 0 2h-1.165l-1.403 7.716A4 4 0 0 1 14.496 22H9.504a4 4 0 0 1-3.936-3.284L4.165 11H3a1 1 0 0 1 0-2h1.061a8.002 8.002 0 0 1 15.878 0Zm-3.082 0A6.002 6.002 0 0 0 6.082 9Z");
}
</style><path class="o3dt8uomw"/>`,
		"fallback": "coolicons:bucket-fill-round",
	});
}

export default Component;
