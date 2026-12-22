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
		"content": `<style>.v3xfjgb5i {
  fill: currentColor;
  d: path("M8 11h8a1 1 0 0 1 0 2H8a1 1 0 0 1 0-2");
}
</style><path class="v3xfjgb5i"/>`,
		"fallback": "coolicons:minus-small-fill-sharp",
	});
}

export default Component;
