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
		"content": `<style>.zg8nl-bzu {
  fill: currentColor;
  d: path("M21 7a1 1 0 0 1 .992 1.124l-1 8A1 1 0 0 1 20 17h-5a1 1 0 0 1-.97-.757L12.719 11h-1.438L9.97 16.243A1 1 0 0 1 9 17H4a1 1 0 0 1-.992-.876l-1-8A.997.997 0 0 1 3 7Z");
}
</style><path class="zg8nl-bzu"/>`,
		"fallback": "coolicons:sunglasses-fill-sharp",
	});
}

export default Component;
