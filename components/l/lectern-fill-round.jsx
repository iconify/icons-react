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
		"content": `<style>.kznw1ajyq {
  fill: currentColor;
  d: path("m13.932 4.518l2.189 2.189A3 3 0 0 1 17 8.828V10h2a2.235 2.235 0 0 1 2 3.236l-.382.764H3.382L3 13.236A2.234 2.234 0 0 1 5 10h10V8.828a1 1 0 0 0-.293-.707l-2.189-2.189a2 2 0 1 1 1.414-1.414M16 20h2a1 1 0 0 1 0 2H6a1 1 0 0 1 0-2h2v-4h8Z");
}
</style><path class="kznw1ajyq"/>`,
		"fallback": "coolicons:lectern-fill-round",
	});
}

export default Component;
