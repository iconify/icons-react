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
		"content": `<style>.cbfx1ymkm {
  fill: currentColor;
  d: path("M14.5 10a4.5 4.5 0 1 1 0 9a4.5 4.5 0 0 1 0-9M14 2a2 2 0 0 1 2 2v5.208a5.5 5.5 0 0 0-3.791.292H7.5a.5.5 0 0 0 0 1h3.227A5.5 5.5 0 0 0 9.208 13H7.5a.5.5 0 0 0 0 1h1.523a5.48 5.48 0 0 0 1.234 4H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm.5 10a.5.5 0 0 0-.5.5v2.793l-1.146-1.146a.5.5 0 1 0-.707.707l2.001 2.002a.5.5 0 0 0 .35.144h.005a.5.5 0 0 0 .35-.146l2-2a.5.5 0 1 0-.707-.707L15 15.293V12.5a.5.5 0 0 0-.5-.5m-7-6a.5.5 0 0 0 0 1h5a.5.5 0 0 0 0-1z");
}
</style><path class="cbfx1ymkm"/>`,
		"fallback": "fluent:document-one-page-arrow-down-20-filled",
	});
}

export default Component;
