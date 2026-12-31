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
		"content": `<style>.exo6epbqf {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m17 8l3.368 10.103A1.442 1.442 0 0 1 19 20H5a1.442 1.442 0 0 1-1.368-1.897L7 8m3 0L9 20m5-12l1 12M7 8V6a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2M7 8h10");
}

.ft5dv1b6b {
  fill: none;
}

.sa78irb5i {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m17 8l3.368 10.103A1.442 1.442 0 0 1 19 20H5a1.44 1.44 0 0 1-1.368-1.897L7 8V6a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2Z");
}
</style><g class="ft5dv1b6b"><path class="sa78irb5i"/><path class="exo6epbqf"/></g>`,
		"fallback": "coolicons:skirt-duotone",
	});
}

export default Component;
