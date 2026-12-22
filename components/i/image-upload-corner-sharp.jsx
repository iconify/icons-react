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
		"content": `<style>.xs4lt_bqt {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11.535 21H3V3h18v8.535M3 16l5-5l4.172 4.172M12 8a1 1 0 1 0 2 0a1 1 0 0 0-2 0m9 10l-3-3l-3 3m3-3v6");
}
</style><path class="xs4lt_bqt"/>`,
		"fallback": "coolicons:image-upload-corner-sharp",
	});
}

export default Component;
