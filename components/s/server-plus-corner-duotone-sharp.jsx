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
		"content": `<style>.arfs-vbtz {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 4h18v6H3zm8.127 16H3v-6h9.144M7 7zm0 10zm8 1h6m-3-3v6");
}

.ft5dv1b6b {
  fill: none;
}

.orhwopm5h {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M21 10H3V4h18ZM3 20v-6h9.144v.353q0 .115.02.228a1 1 0 0 1-.22.828a4.01 4.01 0 0 0-.817 3.611V20Z");
}
</style><g class="ft5dv1b6b"><path class="orhwopm5h"/><path class="arfs-vbtz"/></g>`,
		"fallback": "coolicons:server-plus-corner-duotone-sharp",
	});
}

export default Component;
