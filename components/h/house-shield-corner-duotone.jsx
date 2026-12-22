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

.gyuqton_z {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M10.8 21H6a2 2 0 0 1-2-2v-8.092c0-.577.249-1.126.683-1.506l6-5.25a2 2 0 0 1 2.634 0l6 5.25c.434.38.683.929.683 1.506V11m-2 4h2a1 1 0 0 1 1 1v1c0 2-1.25 3.25-3 4c-1.75-.75-3-2-3-4v-1a1 1 0 0 1 1-1z");
}

.svgg8iwwm {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M11 16v1a8 8 0 0 0 .293 2.209a1 1 0 0 1-.2.92a1.2 1.2 0 0 0-.293.787V21H6a2 2 0 0 1-2-2v-8.092c0-.576.25-1.126.683-1.506l6-5.25a2.004 2.004 0 0 1 2.634 0l6 5.25c.434.379.683.93.683 1.506V11h-4a4.984 4.984 0 0 0-5 5m9-1a1 1 0 0 1 1 1v1c-.002 1.994-1.259 3.253-3 4c-1.741-.747-2.998-2.006-3-4v-1a1 1 0 0 1 1-1Z");
}
</style><g class="ft5dv1b6b"><path class="svgg8iwwm"/><path class="gyuqton_z"/></g>`,
		"fallback": "coolicons:house-shield-corner-duotone",
	});
}

export default Component;
