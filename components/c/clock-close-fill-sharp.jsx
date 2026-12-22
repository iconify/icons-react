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
		"content": `<style>.uzdlybbju {
  fill: currentColor;
  d: path("M18.939 13h-2.92A2.993 2.993 0 0 0 13 16.019v2.92a1 1 0 0 1-.876.992a9 9 0 1 1 7.807-7.807a1 1 0 0 1-.992.876M14 10h-2V7a1 1 0 0 0-2 0v4a1 1 0 0 0 1 1h3a1 1 0 0 0 0-2m4 6.586l1.293-1.293a.999.999 0 1 1 1.414 1.414L19.414 18l1.293 1.293a.999.999 0 1 1-1.414 1.414L18 19.414l-1.293 1.293a.999.999 0 1 1-1.414-1.414L16.586 18l-1.293-1.293a.999.999 0 1 1 1.414-1.414Z");
}
</style><path class="uzdlybbju"/>`,
		"fallback": "coolicons:clock-close-fill-sharp",
	});
}

export default Component;
