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

.s08kymbsg {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M19.707 8.293A1 1 0 0 1 20 9v2a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a5 5 0 0 1 5-5h4c.265 0 .52.105.707.293ZM13 7a2 2 0 0 0 2 2h3l-5-5Z");
}

.xx50d-b1u {
  d: path("M19 10h-4a3 3 0 0 1-3-3V3a1.002 1.002 0 0 1 1.707-.707l6 6A1 1 0 0 1 19 10m-5-3a.997.997 0 0 0 1 1h1.586L14 5.414ZM8 19a3 3 0 1 1-6 0a1 1 0 0 1 2 0c0 .406.246.772.622.926a.985.985 0 0 0 1.083-.221A1 1 0 0 0 6 19v-4a1 1 0 0 1 2 0Zm4 3h-2a1 1 0 0 1 0-2h2c.292 0 .623-.037.855-.233c.191-.161.191-.373 0-.534c-.232-.196-.563-.233-.855-.233c-.772 0-1.546-.199-2.145-.704c-1.138-.961-1.138-2.631 0-3.592C10.454 14.199 11.228 14 12 14h2a1 1 0 0 1 0 2h-2c-.292 0-.623.037-.855.233c-.191.161-.191.373 0 .534c.232.196.563.233.855.233c.772 0 1.546.199 2.145.704c1.138.961 1.138 2.631 0 3.592c-.599.505-1.373.704-2.145.704m7-5.803l1.168-1.752a1 1 0 0 1 1.664 1.11L20.202 18l1.63 2.445a1 1 0 0 1-1.664 1.11L19 19.803l-1.168 1.752a1 1 0 0 1-1.664-1.11L17.798 18l-1.63-2.445a1 1 0 0 1 1.664-1.11Z");
}
</style><g class="cuyn6tgcc"><path class="s08kymbsg"/><path class="xx50d-b1u"/></g>`,
		"fallback": "coolicons:file-jsx-bulk-round",
	});
}

export default Component;
