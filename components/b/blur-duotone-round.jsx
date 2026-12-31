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
		"content": `<style>.cja40xbla {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M7 7.5a.5.5 0 1 0 1 0a.5.5 0 0 0-1 0m.5 0h.01M7 12a.5.5 0 1 0 1 0a.5.5 0 0 0-1 0m.5 0h.01M7 16.5a.5.5 0 1 0 1 0a.5.5 0 0 0-1 0m.5 0h.01m3.99-9a.5.5 0 1 0 1 0a.5.5 0 0 0-1 0m.5 0h.01M11 12a1 1 0 1 0 2 0a1 1 0 0 0-2 0m.5 4.5a.5.5 0 1 0 1 0a.5.5 0 0 0-1 0m.5 0h.01m3.99-9a.5.5 0 1 0 1 0a.5.5 0 0 0-1 0m.5 0h.01M16 12a.5.5 0 1 0 1 0a.5.5 0 0 0-1 0m.5 0h.01M16 16.5a.5.5 0 1 0 1 0a.5.5 0 0 0-1 0m.5 0h.01M3 7.5h.01M21 7.5h-.01M7.5 3h.01M7.5 21h.01M3 12h.01M21 12h-.01M12 3h.01M12 21h.01M3 16.5h.01m17.99 0h-.01M16.5 3h.01m-.01 18h.01");
}

.ft5dv1b6b {
  fill: none;
}

.m8upvbc9g {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M7.5 8a.5.5 0 1 1 0-1a.5.5 0 0 1 0 1M12 8a.5.5 0 1 1 0-1a.5.5 0 0 1 0 1m4.5 0a.5.5 0 1 1 0-1a.5.5 0 0 1 0 1M12 13a1 1 0 1 1 0-2a1 1 0 0 1 0 2m-4.5-.5a.5.5 0 1 1 0-1a.5.5 0 0 1 0 1m9 0a.5.5 0 1 1 0-1a.5.5 0 0 1 0 1m-9 4.5a.5.5 0 1 1 0-1a.5.5 0 0 1 0 1m4.5 0a.5.5 0 1 1 0-1a.5.5 0 0 1 0 1m4.5 0a.5.5 0 1 1 0-1a.5.5 0 0 1 0 1");
}
</style><g class="ft5dv1b6b"><path class="m8upvbc9g"/><path class="cja40xbla"/></g>`,
		"fallback": "coolicons:blur-duotone-round",
	});
}

export default Component;
