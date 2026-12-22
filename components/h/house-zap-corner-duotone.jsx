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
		"content": `<style>.ft5dv1b6b {
  fill: none;
}

.o_f1bzzwq {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12.537 21H6a2 2 0 0 1-2-2v-8.092c0-.577.249-1.126.683-1.506l6-5.25a2 2 0 0 1 2.634 0l6 5.25c.434.38.683.929.683 1.506V11m-1 4l-3 3h4l-3 3");
}

.wf9e9ojgu {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M4 19v-8.092c0-.576.25-1.126.683-1.506l6-5.25a2.004 2.004 0 0 1 2.634 0l6 5.25c.434.379.683.93.683 1.506v.212a4 4 0 0 0-3.832 1.048l-3 3a4.01 4.01 0 0 0-.945 4.165l.314.942V21H6a2 2 0 0 1-2-2");
}
</style><g class="ft5dv1b6b"><path class="wf9e9ojgu"/><path class="o_f1bzzwq"/></g>`,
		"fallback": "coolicons:house-zap-corner-duotone",
	});
}

export default Component;
