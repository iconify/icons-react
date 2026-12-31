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
		"content": `<style>.g734mo02t {
  fill: currentColor;
  d: path("m9.172 9.164l6.871-6.871a.999.999 0 1 1 1.414 1.414l-.543.543l1.793 1.793a1 1 0 0 1-1.363 1.462a.999.999 0 0 1-1.462 1.363l-1.793-1.793l-3.503 3.503a4.536 4.536 0 1 1-1.414-1.414m6.535 8.129L17 18.586l3.293-3.293a.999.999 0 1 1 1.414 1.414l-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414");
}
</style><path class="g734mo02t"/>`,
		"fallback": "coolicons:key-check-corner-fill-sharp",
	});
}

export default Component;
