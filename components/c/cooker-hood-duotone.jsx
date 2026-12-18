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

.owm7k9y5y {
  d: path("M3.5 16L20.5 16C20.7761 16 21 16.2239 21 16.5L21 18.5C21 18.7761 20.7761 19 20.5 19L3.5 19C3.2239 19 3 18.7761 3 18.5L3 16.5C3 16.2239 3.2239 16 3.5 16Z");
}

.uelh51bzu {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3.5193 14L7 9.6492L7 5C7 3.8954 7.8954 3 9 3L15 3C16.1046 3 17 3.8954 17 5L17.0001 9.6493L20.4807 14L20.5 14C21.8807 14 23 15.1193 23 16.5L23 18.5C23 19.8807 21.8807 21 20.5 21L3.5 21C2.1193 21 1 19.8807 1 18.5L1 16.5C1 15.1193 2.1193 14 3.5 14Z");
}
</style><g class="cuyn6tgcc"><path class="uelh51bzu"/><path class="owm7k9y5y"/></g>`,
		"fallback": "keyline-icons:cooker-hood-duotone",
	});
}

export default Component;
