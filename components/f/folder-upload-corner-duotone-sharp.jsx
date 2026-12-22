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
		"content": `<style>.d0dt88b5z {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M12 6h9v5.535h-.987A4 4 0 0 0 18.018 11h-.03c-1.058 0-2.072.42-2.82 1.168l-3 3a4 4 0 0 0-1.041 3.857V20H3V4h7Z");
}

.ft5dv1b6b {
  fill: none;
}

.ih01-4b7x {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11.127 20H3V4h7l2 2h9v5.535M21 18l-3-3l-3 3m3-3v6");
}
</style><g class="ft5dv1b6b"><path class="d0dt88b5z"/><path class="ih01-4b7x"/></g>`,
		"fallback": "coolicons:folder-upload-corner-duotone-sharp",
	});
}

export default Component;
