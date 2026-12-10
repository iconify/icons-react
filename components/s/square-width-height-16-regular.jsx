import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.kgz1p8b8e {
  fill: currentColor;
  d: path("M3.5 5a.5.5 0 0 1 0 1H3v7h.5a.5.5 0 0 1 0 1h-2a.5.5 0 0 1 0-1H2V6h-.5a.5.5 0 0 1 0-1zm8.75 0c.966 0 1.75.784 1.75 1.75v5.5A1.75 1.75 0 0 1 12.25 14h-5.5A1.75 1.75 0 0 1 5 12.25v-5.5C5 5.784 5.784 5 6.75 5zm-5.5 1a.75.75 0 0 0-.75.75v5.5c0 .414.336.75.75.75h5.5a.75.75 0 0 0 .75-.75v-5.5a.75.75 0 0 0-.75-.75zm6.75-5a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0V3H6v.5a.5.5 0 0 1-1 0v-2a.5.5 0 0 1 1 0V2h7v-.5a.5.5 0 0 1 .5-.5");
}
</style><path class="kgz1p8b8e"/>`,
		"fallback": "fluent:square-width-height-16-regular",
	});
}

export default Component;
