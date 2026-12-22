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
		"content": `<style>.o43_-oz4p {
  fill: currentColor;
  d: path("M21.196 4.177a1 1 0 0 1 .785 1.176l-2.55 12.748a.999.999 0 1 1-1.961-.392l2.353-11.767l-9.806-1.961a1.001 1.001 0 0 1 .393-1.962ZM2 21V8a1 1 0 0 1 1-1h11a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1");
}
</style><path class="o43_-oz4p"/>`,
		"fallback": "coolicons:cards-fill-sharp",
	});
}

export default Component;
