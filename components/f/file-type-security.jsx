import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":32,"height":32};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.clabh3b7e {
  stroke-linecap: round;
  d: path("M27.804 9.044c-.014 5.593-2.372 11.026-6.707 15.458a29.4 29.4 0 0 1-5.098 4.117M4.196 9.044c.014 5.593 2.372 11.026 6.707 15.458a29.4 29.4 0 0 0 5.098 4.117");
}

.mgs28obdl {
  fill: none;
  stroke: var(--svg-color--755838, #755838);
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.y75or66bw {
  fill: var(--svg-color--fff, #fff);
  d: path("M15.165 3.399L4.195 9.042zm1.662-.002L27.796 9.04zm-1.564.016l1.571-.032z");
}
</style><g class="mgs28obdl"><path class="clabh3b7e"/><path class="y75or66bw"/></g>`,
		"fallback": "vscode-icons:file-type-security",
	});
}

export default Component;
