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
		"content": `<style>.zrgy7xbyx {
  fill: currentColor;
  d: path("M18.901 7H19a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3h-.382l.276.553a1 1 0 1 1-1.788.894L16.382 19H7.618l-.724 1.447a1 1 0 1 1-1.788-.894L5.382 19H5a3 3 0 0 1-3-3v-6a3 3 0 0 1 3-3h4.099a5.003 5.003 0 0 1 9.802 0M11 8a3 3 0 1 0 6 0a3 3 0 0 0-6 0m3-1a1 1 0 1 1 0 2a1 1 0 0 1 0-2m-6 7v-2a1 1 0 0 0-2 0v2a1 1 0 0 0 2 0");
}
</style><path class="zrgy7xbyx"/>`,
		"fallback": "coolicons:projector-fill",
	});
}

export default Component;
