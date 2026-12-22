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
		"content": `<style>.c6whylbqw {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M18 10H6a3 3 0 1 1 0-6h12a3 3 0 1 1 0 6M6 20a3 3 0 1 1 0-6h6.144v.353q0 .115.02.228a1 1 0 0 1-.22.828a4.01 4.01 0 0 0-.817 3.611V20Z");
}

.ft5dv1b6b {
  fill: none;
}

.v0ebgvbte {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 4h6a3 3 0 1 1 0 6H6a3 3 0 1 1 0-6zm-.873 16H6a3 3 0 1 1 0-6h6.144M7 7zm0 10zm8 1h6m-3-3v6");
}
</style><g class="ft5dv1b6b"><path class="c6whylbqw"/><path class="v0ebgvbte"/></g>`,
		"fallback": "coolicons:server-plus-corner-duotone-round",
	});
}

export default Component;
