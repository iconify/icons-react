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
		"content": `<style>.g97yptbso {
  fill: currentColor;
  d: path("M5 2h8c.265 0 .52.105.707.293l6 6A1 1 0 0 1 20 9v8a1 1 0 0 1-1 1h-4.586l2.293 2.293a.999.999 0 1 1-1.414 1.414L12 18.414l-3.293 3.293a.999.999 0 1 1-1.414-1.414L9.586 18H5a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1m8 2v5h5Z");
}
</style><path class="g97yptbso"/>`,
		"fallback": "coolicons:file-presentation-fill-sharp",
	});
}

export default Component;
