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
		"content": `<style>.ts6su_n3y {
  fill: currentColor;
  d: path("M13 2c.265 0 .52.105.707.293l6 6A1 1 0 0 1 20 9v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1Zm0 7h5l-5-5Zm-2.521 2.122A1 1 0 0 0 9 12v6a1 1 0 0 0 1.479.878l5.5-3a1 1 0 0 0 0-1.756Z");
}
</style><path class="ts6su_n3y"/>`,
		"fallback": "coolicons:file-play-fill-sharp",
	});
}

export default Component;
