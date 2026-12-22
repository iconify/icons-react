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
		"content": `<style>.xi-v1jb-s {
  fill: currentColor;
  d: path("m13.707 2.293l6 6A1 1 0 0 1 20 9v4a5 5 0 0 1-5 5h-.586l2.293 2.293a.999.999 0 1 1-1.414 1.414L12 18.414l-3.293 3.293a.999.999 0 1 1-1.414-1.414L9.586 18H9a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5h4c.265 0 .52.105.707.293M13 4v3a2 2 0 0 0 2 2h3Z");
}
</style><path class="xi-v1jb-s"/>`,
		"fallback": "coolicons:file-presentation-fill-round",
	});
}

export default Component;
