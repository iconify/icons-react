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
		"content": `<style>.ppy23invd {
  fill: currentColor;
  d: path("M4.106 5.552C4.649 4.468 5.659 3.001 7 3h10c1.341.001 2.351 1.468 2.894 2.552l1 2v.001c.07.139.106.292.106.447v3.127a1 1 0 0 1-2 0V9H5v9a1 1 0 0 0 1 1h5.127a1 1 0 0 1 0 2H6a3 3 0 0 1-3-3V8c0-.155.036-.308.106-.447l1-2Zm13.187 16.155l-3-3a1 1 0 0 1 1.414-1.414L17 18.586V15a1 1 0 0 1 2 0v3.586l1.293-1.293a.999.999 0 1 1 1.414 1.414l-3 3a1 1 0 0 1-1.414 0");
}
</style><path class="ppy23invd"/>`,
		"fallback": "coolicons:package-download-corner-fill",
	});
}

export default Component;
