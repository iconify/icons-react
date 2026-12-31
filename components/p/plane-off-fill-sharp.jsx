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
		"content": `<style>.s4-wqmblq {
  fill: currentColor;
  d: path("m3.707 1.293l19 19a.999.999 0 1 1-1.414 1.414l-2.357-2.356a1 1 0 0 1-.229.356l-2 2a.998.998 0 0 1-1.539-.152l-3.445-5.168L10 17.535V20c0 .265-.105.52-.293.707l-1 1a.998.998 0 0 1-1.539-.152l-1.889-2.834l-2.834-1.889a.998.998 0 0 1-.152-1.539l1-1A1 1 0 0 1 4 14h2.465l1.148-1.723l-5.168-3.445a.998.998 0 0 1-.152-1.539l2-2a1 1 0 0 1 .356-.229L2.293 2.707a.999.999 0 1 1 1.414-1.414m12.414 9.586l-3.707-3.707l2.879-2.879c.77-.771 1.784-1.678 2.886-1.899c.99-.197 1.836.207 2.528.899c1.951 1.952.536 3.878-1 5.414l-2.879 2.879Z");
}
</style><path class="s4-wqmblq"/>`,
		"fallback": "coolicons:plane-off-fill-sharp",
	});
}

export default Component;
