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
		"content": `<style>.cuyn6tgcc {
  fill: currentColor;
}

.ldvg-jpfq {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M20 4a1 1 0 0 1 1 1v3.975a.9.9 0 0 0-.045-.272A.3.3 0 0 0 20.7 9a.7.7 0 0 1-.7.7h-4.318a.3.3 0 0 0-.3.3H13a2.99 2.99 0 0 0-3 3v.889a10.1 10.1 0 0 0 .465 3.042a10 10 0 0 0 1.355 2.758c.117.168.18.368.18.573V21a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Z");
}

.wh2xdxufi {
  d: path("M9 3v2a1 1 0 0 1-2 0V3a1 1 0 0 1 2 0m8 0v2a1 1 0 0 1-2 0V3a1 1 0 0 1 2 0M4 8h16a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2m9 4h2.667a1 1 0 0 1 .928.629l.889 2.222a1 1 0 0 1-.221 1.078l-.627.627l.808.808l.627-.627a1 1 0 0 1 1.078-.221l2.222.889a1 1 0 0 1 .629.928V21a1 1 0 0 1-1 1h-.889A8.11 8.11 0 0 1 12 13.889V13a1 1 0 0 1 1-1");
}
</style><g class="cuyn6tgcc"><path class="ldvg-jpfq"/><path class="wh2xdxufi"/></g>`,
		"fallback": "coolicons:calendar-phone-corner-bulk-sharp",
	});
}

export default Component;
