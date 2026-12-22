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

.koj39ebkl {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M21 7v4.535h-.987A4 4 0 0 0 18.018 11h-.03c-1.058 0-2.072.42-2.82 1.168l-3 3a4.01 4.01 0 0 0-.633 4.844V21H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4");
}

.xh1hdbzby {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11.535 21H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v4.535M3 16l3-3a2.83 2.83 0 0 1 4 0l2 2q.072.072.152.132M12 8a1 1 0 1 0 2 0a1 1 0 0 0-2 0m9 10l-3-3l-3 3m3-3v6");
}
</style><g class="ft5dv1b6b"><path class="koj39ebkl"/><path class="xh1hdbzby"/></g>`,
		"fallback": "coolicons:image-upload-corner-duotone-round",
	});
}

export default Component;
