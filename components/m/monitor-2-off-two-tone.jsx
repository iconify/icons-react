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
		"content": `<style>.iuvme8a7o {
  d: path("M17 17L5 17C3.3431 17 2 15.6569 2 14L2 6C2 4.9153 2.5756 3.965 3.4381 3.4381M12 17L12 21M8 21L16 21M2 2L22 22");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.wesuuiz2z {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M18 18L5 18C2.7908 18 1 16.2092 1 14L1 6C1 4.64 1.6787 3.4385 2.7158 2.7158ZM19 2C21.2092 2 23 3.7908 23 6L23 14C23 14.8815 22.7149 15.6964 22.2318 16.3575C22.0594 16.5933 21.7926 16.742 21.5014 16.7645C21.2102 16.787 20.9238 16.6811 20.7172 16.4746L7.9497 3.7071C7.6637 3.4211 7.5782 2.991 7.733 2.6173C7.8878 2.2436 8.2524 2 8.6569 2Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path class="wesuuiz2z"/><path class="iuvme8a7o"/></g>`,
		"fallback": "keyline-icons:monitor-2-off-two-tone",
	});
}

export default Component;
