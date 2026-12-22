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

.icpo39bkr {
  d: path("M2 12V8a5 5 0 0 1 5-5h10a5 5 0 0 1 5 5v4a3.98 3.98 0 0 1-1.172 2.828A3.98 3.98 0 0 1 18 16a1 1 0 0 1 0-2a2 2 0 0 0 2-2V8a3 3 0 0 0-3-3H7a3 3 0 0 0-3 3v4a2 2 0 0 0 2 2a1 1 0 0 1 0 2a3.98 3.98 0 0 1-2.828-1.172A3.98 3.98 0 0 1 2 12m9 9c-.488 0-.971-.097-1.421-.284a3.4 3.4 0 0 1-1.116-.732c-.327-.327-.577-.732-.655-1.193a1.71 1.71 0 0 1 .485-1.498l1-1a3.83 3.83 0 0 1 5.414 0l1 1c.394.394.578.947.485 1.498c-.078.461-.328.866-.655 1.193a3.4 3.4 0 0 1-1.116.732c-.45.187-.933.284-1.421.284Zm2-2c.399 0 .859-.152 1.139-.447l-.846-.846a1.83 1.83 0 0 0-2.586 0l-.846.846c.28.294.74.447 1.139.447Z");
}

.m6_0g2b_u {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 12V8a5 5 0 0 1 5-5h10a5 5 0 0 1 5 5v4a4 4 0 0 1-4 4a1 1 0 0 1-.707-.293L12 10.414l-5.293 5.293A1 1 0 0 1 6 16a4 4 0 0 1-4-4m11 9h-2c-.488 0-.971-.097-1.421-.284a3.4 3.4 0 0 1-1.116-.732c-.327-.327-.577-.732-.655-1.193a1.71 1.71 0 0 1 .485-1.498l1-1a3.83 3.83 0 0 1 5.414 0l1 1c.394.394.578.947.485 1.498c-.078.461-.328.866-.655 1.193a3.4 3.4 0 0 1-1.116.732c-.45.187-.933.284-1.421.284");
}
</style><g class="cuyn6tgcc"><path class="m6_0g2b_u"/><path class="icpo39bkr"/></g>`,
		"fallback": "coolicons:airplay-bulk-round",
	});
}

export default Component;
