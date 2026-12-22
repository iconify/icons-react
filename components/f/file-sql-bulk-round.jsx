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

.wy3lcbc2p {
  d: path("M19 10h-4a3 3 0 0 1-3-3V3a1.002 1.002 0 0 1 1.707-.707l6 6A1 1 0 0 1 19 10m-5-3a.997.997 0 0 0 1 1h1.586L14 5.414Zm-9 9c-.292 0-.623.037-.855.233c-.191.161-.191.373 0 .534c.232.196.563.233.855.233c.772 0 1.546.199 2.145.704c1.138.961 1.138 2.631 0 3.592C6.546 21.801 5.772 22 5 22H3a1 1 0 0 1 0-2h2c.292 0 .623-.037.855-.233c.191-.161.191-.373 0-.534C5.623 19.037 5.292 19 5 19c-.772 0-1.546-.199-2.145-.704c-1.138-.961-1.138-2.631 0-3.592C3.454 14.199 4.228 14 5 14h2a1 1 0 0 1 0 2Zm10 1v1c0 .696-.241 1.366-.683 1.903l.39.39a.999.999 0 1 1-1.414 1.414l-.755-.755A3.003 3.003 0 0 1 9 18v-1a3 3 0 1 1 6 0m3 3h3a1 1 0 0 1 0 2h-4a1 1 0 0 1-1-1v-6a1 1 0 0 1 2 0Zm-5.116-1.53A1 1 0 0 0 13 18v-1a1 1 0 0 0-2 0v1a.97.97 0 0 0 .134.501a1 1 0 0 1 1.573-.208Z");
}
</style><g class="cuyn6tgcc"><path class="s08kymbsg"/><path class="wy3lcbc2p"/></g>`,
		"fallback": "coolicons:file-sql-bulk-round",
	});
}

export default Component;
