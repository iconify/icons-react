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
		"content": `<style>.f9hge6btj {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11.083 17H9c-1.281 0-2.36.36-3 1l-1 1c-.738.738-2-.524-2-2V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v3.343M15 19a2 2 0 0 1 2-2h2a2 2 0 1 1 0 4h-2a2 2 0 0 1-2-2m1-2v-1a2 2 0 1 1 4 0v1");
}

.ft5dv1b6b {
  fill: none;
}

.nrmrctbjw {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M7 3h10a4 4 0 0 1 4 4v3.343h-.983a6.002 6.002 0 0 0-7.995 5.09a1.1 1.1 0 0 1-.143.429a6 6 0 0 0-.536 1.115V16h-.26v1H9c-1.055 0-2.225.228-3 1l-1 1c-.738.738-2-.524-2-2V7a4 4 0 0 1 4-4");
}
</style><g class="ft5dv1b6b"><path class="nrmrctbjw"/><path class="f9hge6btj"/></g>`,
		"fallback": "coolicons:chat-lock-corner-duotone-round",
	});
}

export default Component;
