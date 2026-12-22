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
		"content": `<style>.cuyn6tgcc {
  fill: currentColor;
}

.gw-4sb-ox {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m5.214 2.684l14.205 4.735a1.828 1.828 0 0 1 .239 3.37l-5.614 2.807c-.195.098-.35.253-.448.447l-2.807 5.615a1.828 1.828 0 0 1-3.37-.239L2.684 5.214a1.999 1.999 0 0 1 2.53-2.53");
}

.ldepwbbnk {
  d: path("M19.419 7.419a1.828 1.828 0 0 1 .239 3.37l-5.614 2.807c-.195.098-.35.253-.448.447l-2.807 5.615a1.828 1.828 0 0 1-3.37-.239L2.684 5.214a1.999 1.999 0 0 1 2.53-2.53ZM4.581 4.581l4.604 13.812l2.622-5.244a3 3 0 0 1 1.342-1.342l5.244-2.622Z");
}
</style><g class="cuyn6tgcc"><path class="gw-4sb-ox"/><path class="ldepwbbnk"/></g>`,
		"fallback": "coolicons:navigation-bulk",
	});
}

export default Component;
