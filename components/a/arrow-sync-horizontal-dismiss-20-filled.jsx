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
		"content": `<style>.v72of8byt {
  fill: currentColor;
  d: path("M14.5 10a4.5 4.5 0 1 1 0 9a4.5 4.5 0 0 1 0-9m-8.25 2a.75.75 0 0 1 0 1.5H5.13a6 6 0 0 0 4.062 2.444c.152.558.39 1.08.697 1.552A7.48 7.48 0 0 1 4 14.497v1.253a.75.75 0 0 1-1.5 0v-3a.75.75 0 0 1 .75-.75zm10.104.646a.5.5 0 0 0-.707 0L14.5 13.794l-1.146-1.146a.5.5 0 1 0-.707.707l1.146 1.146l-1.146 1.146a.5.5 0 1 0 .707.707l1.146-1.146l1.146 1.146a.5.5 0 1 0 .707-.707L15.208 14.5l1.146-1.146a.5.5 0 0 0 0-.707M10 2.5a7.48 7.48 0 0 1 6 3.004V4.25a.75.75 0 0 1 1.5 0v3a.75.75 0 0 1-.75.75h-3a.75.75 0 0 1 0-1.5h1.118A5.99 5.99 0 0 0 10 4a6 6 0 0 0-5.954 5.252c-.051.41-.382.748-.796.748s-.755-.337-.714-.749A7.5 7.5 0 0 1 10 2.5");
}
</style><path class="v72of8byt"/>`,
		"fallback": "fluent:arrow-sync-horizontal-dismiss-20-filled",
	});
}

export default Component;
