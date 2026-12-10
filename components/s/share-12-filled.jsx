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
		"content": `<style>.hvzp2jb5a {
  fill: currentColor;
  d: path("M5.5 2a.5.5 0 0 1 0 1H4a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1a.5.5 0 1 1 1 0a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm1.79-.95c.18-.08.39-.05.53.07l3.51 3c.11.099.17.23.17.379a.5.5 0 0 1-.17.38l-3.51 3c-.15.13-.36.16-.53.07A.49.49 0 0 1 7 7.5V6.05c-.84.15-1.56.69-1.95 1.47l-.11.21a.5.5 0 0 1-.56.26A.486.486 0 0 1 4 7.5v-1c0-1.76 1.31-3.22 3-3.46V1.5c0-.2.11-.37.29-.45");
}
</style><path class="hvzp2jb5a"/>`,
		"fallback": "fluent:share-12-filled",
	});
}

export default Component;
