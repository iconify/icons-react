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
		"content": `<style>.ut282-bnk {
  fill: currentColor;
  d: path("M18.901 7H21a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-2.382l.276.553a1 1 0 1 1-1.788.894L16.382 19H7.618l-.724 1.447a1 1 0 1 1-1.788-.894L5.382 19H3a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1h6.099a5.003 5.003 0 0 1 9.802 0M11 8a3 3 0 1 0 6 0a3 3 0 0 0-6 0m3-1a1 1 0 1 1 0 2a1 1 0 0 1 0-2m-6 7v-2a1 1 0 0 0-2 0v2a1 1 0 0 0 2 0");
}
</style><path class="ut282-bnk"/>`,
		"fallback": "coolicons:projector-fill-sharp",
	});
}

export default Component;
