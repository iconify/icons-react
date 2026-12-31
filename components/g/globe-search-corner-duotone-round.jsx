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
		"content": `<style>.dl1vholyi {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M20.836 11.172a6.832 6.832 0 0 0-11.437 3.061a6.83 6.83 0 0 0 1.773 6.603v.126a9 9 0 1 1 9.79-9.79Z");
}

.ft5dv1b6b {
  fill: none;
}

.z8hut1utm {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M20.807 10.139a9.002 9.002 0 1 0-10.668 10.668M12 3c-2.21 0-4 4.03-4 9c0 1.119.091 2.19.257 3.179M12 3c1.764 0 3.26 2.566 3.792 6.129M3 12h6.865M18 18a2.828 2.828 0 1 1-4-4a2.828 2.828 0 0 1 4 4m0 0l2 2");
}
</style><g class="ft5dv1b6b"><path class="dl1vholyi"/><path class="z8hut1utm"/></g>`,
		"fallback": "coolicons:globe-search-corner-duotone-round",
	});
}

export default Component;
