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

.gz0c98xtu {
  fill-rule: evenodd;
  d: path("M12.5 8L16.5 8C20.0899 8 23 10.9101 23 14.5C23 18.0899 20.0899 21 16.5 21L12.5 21C8.9101 21 6 18.0899 6 14.5C6 10.9101 8.9101 8 12.5 8ZM15.5 12.2087L15.5 15L12.5 15L12.5 17L16.5 17C17.0523 17 17.5 16.5523 17.5 16L17.5 12.2087Z");
}

.syjxjabtl {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 3L16.5 3C17.0523 3 17.5 3.4477 17.5 4L17.5 16C17.5 16.5523 17.0523 17 16.5 17L2 17C1.4477 17 1 16.5523 1 16L1 4C1 3.4477 1.4477 3 2 3Z");
}
</style><g class="cuyn6tgcc"><path class="syjxjabtl"/><path clip-rule="evenodd" class="gz0c98xtu"/></g>`,
		"fallback": "keyline-icons:glass-capsule-sharp-duotone",
	});
}

export default Component;
