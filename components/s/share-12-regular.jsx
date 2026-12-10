import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":12,"height":12};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.f01kzpbfe {
  fill: currentColor;
  d: path("M5.5 2a.5.5 0 0 1 0 1H4a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1a.5.5 0 0 1 1 0a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm1.79-.95c.18-.08.39-.05.53.07l3.51 3c.11.099.17.23.17.379a.5.5 0 0 1-.17.38l-3.51 3c-.15.13-.36.16-.53.07A.49.49 0 0 1 7 7.5V6.05c-.84.15-1.56.69-1.95 1.47l-.11.21a.5.5 0 0 1-.56.26A.486.486 0 0 1 4 7.5v-1c0-1.76 1.31-3.22 3-3.46V1.5c0-.2.11-.37.29-.45M8 3.499c0 .28-.22.5-.5.5a2.5 2.5 0 0 0-2.42 1.89A3.7 3.7 0 0 1 7.5 5c.28 0 .5.22.5.5v.91l2.24-1.91L8 2.589z");
}
</style><path class="f01kzpbfe"/>`,
		"fallback": "fluent:share-12-regular",
	});
}

export default Component;
