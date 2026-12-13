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
		"content": `<style>.ya28z603d {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M20.2929 2.29289C20.6834 1.90237 21.3164 1.90237 21.707 2.29289C22.0974 2.68342 22.0975 3.31646 21.707 3.70696L3.70696 21.707C3.31646 22.0975 2.68342 22.0974 2.29289 21.707C1.90237 21.3164 1.90237 20.6834 2.29289 20.2929L20.2929 2.29289ZM21 17C21 19.2091 19.2091 21 17 21L7.23438 21L21 7.23438L21 17ZM3 16.75L3 7C3 4.7909 4.7909 3 7 3L16.75 3L3 16.75Z");
}
</style><path clip-rule="evenodd" class="ya28z603d"/>`,
		"fallback": "keyline-icons:square-slash-2-fill",
	});
}

export default Component;
