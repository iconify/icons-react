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
		"content": `<style>.rdkjhvugc {
  fill: currentColor;
  d: path("M15.5 3.344c.315.475.5 1.043.5 1.656v10a3 3 0 0 1-3 3H7a3 3 0 0 1-1.803-.606zM13 2c.677 0 1.3.227 1.802.605L4.499 16.655A3 3 0 0 1 4 15V5a3 3 0 0 1 3-3z");
}
</style><path class="rdkjhvugc"/>`,
		"fallback": "fluent:rectangle-portrait-slash-20-filled",
	});
}

export default Component;
