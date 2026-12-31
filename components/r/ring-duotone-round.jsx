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
		"content": `<style>.fla8hh8kq {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M12 9L7.781 5.625a.896.896 0 0 1-.074-1.332l1-1A1 1 0 0 1 9.414 3h5.172a1 1 0 0 1 .707.293l1 1a.895.895 0 0 1-.074 1.332Z");
}

.ft5dv1b6b {
  fill: none;
}

.w8-ocm7qu {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M6 15a6 6 0 1 0 12 0a6 6 0 0 0-12 0m6-6L7.78 5.625a.895.895 0 0 1-.073-1.332l1-1A1 1 0 0 1 9.414 3h5.172a1 1 0 0 1 .707.293l1 1a.895.895 0 0 1-.074 1.332z");
}
</style><g class="ft5dv1b6b"><path class="fla8hh8kq"/><path class="w8-ocm7qu"/></g>`,
		"fallback": "coolicons:ring-duotone-round",
	});
}

export default Component;
