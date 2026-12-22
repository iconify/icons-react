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

.fzz4ljkfm {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M13.168 15.168A3.93 3.93 0 0 0 12.122 17H7l-4 4V3h18v8.128h-.97a4 4 0 0 0-3.862 1.04Z");
}

.wcczkz1az {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 17H7l-4 4V3h18v8.128M19 15l-3 3h4l-3 3");
}
</style><g class="ft5dv1b6b"><path class="fzz4ljkfm"/><path class="wcczkz1az"/></g>`,
		"fallback": "coolicons:chat-zap-corner-duotone-sharp",
	});
}

export default Component;
