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
		"content": `<style>.aog_1bcjw {
  d: path("M4 4v3a1 1 0 0 1-2 0V3a1 1 0 0 1 1-1h4a1 1 0 0 1 0 2Zm9-2a1 1 0 0 1 0 2h-2a1 1 0 0 1 0-2Zm8 0a1 1 0 0 1 1 1v4a1 1 0 0 1-2 0V4h-3a1 1 0 0 1 0-2ZM11 7a1 1 0 0 1 2 0c0 1.07.311 2.146 1.082 2.918c.348.348.771.613 1.23.789A4.7 4.7 0 0 0 17 11a1 1 0 0 1 0 2c-.574 0-1.151.086-1.688.293a3.5 3.5 0 0 0-1.23.789a3.5 3.5 0 0 0-.789 1.23A4.7 4.7 0 0 0 13 17a1 1 0 0 1-2 0c0-.574-.086-1.151-.293-1.688a3.5 3.5 0 0 0-.789-1.23C9.146 13.311 8.07 13 7 13a1 1 0 0 1 0-2c2.444 0 4-1.556 4-4m-7 6a1 1 0 0 1-2 0v-2a1 1 0 0 1 2 0Zm16 0v-2a1 1 0 0 1 2 0v2a1 1 0 0 1-2 0M4 20h3a1 1 0 0 1 0 2H3a1 1 0 0 1-1-1v-4a1 1 0 0 1 2 0Zm16 0v-3a1 1 0 0 1 2 0v4a1 1 0 0 1-1 1h-4a1 1 0 0 1 0-2Zm-7 2h-2a1 1 0 0 1 0-2h2a1 1 0 0 1 0 2");
}

.cuyn6tgcc {
  fill: currentColor;
}

.vno5ecccu {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M12 6a1 1 0 0 1 1 1c0 .574.086 1.151.293 1.688c.176.459.441.882.789 1.23s.771.613 1.23.789A4.7 4.7 0 0 0 17 11a1 1 0 0 1 0 2c-.574 0-1.151.086-1.688.293a3.5 3.5 0 0 0-1.23.789a3.5 3.5 0 0 0-.789 1.23A4.7 4.7 0 0 0 13 17a1 1 0 0 1-2 0c0-.574-.086-1.151-.293-1.688a3.5 3.5 0 0 0-.789-1.23a3.5 3.5 0 0 0-1.23-.789A4.7 4.7 0 0 0 7 13a1 1 0 0 1 0-2c.574 0 1.151-.086 1.688-.293a3.5 3.5 0 0 0 1.23-.789c.348-.348.613-.771.789-1.23A4.7 4.7 0 0 0 11 7a1 1 0 0 1 1-1m0 4.519A5.4 5.4 0 0 1 10.519 12A5.4 5.4 0 0 1 12 13.481A5.4 5.4 0 0 1 13.481 12A5.4 5.4 0 0 1 12 10.519");
}
</style><g class="cuyn6tgcc"><path class="vno5ecccu"/><path class="aog_1bcjw"/></g>`,
		"fallback": "coolicons:square-dashed-sparkle-bulk-sharp",
	});
}

export default Component;
