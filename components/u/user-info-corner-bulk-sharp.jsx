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
		"content": `<style>.c_x7k131a {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M4 7a5 5 0 1 1 10.001.001A5 5 0 0 1 4 7m11 10.692V21a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1a7 7 0 0 1 .363-2.226a6.99 6.99 0 0 1 5.703-4.711a6.99 6.99 0 0 1 6.769 3.079a1 1 0 0 1 .165.55");
}

.cuyn6tgcc {
  fill: currentColor;
}

.rxqbw9dqz {
  d: path("M2 21a7 7 0 0 1 4.519-6.545a6.99 6.99 0 0 1 7.719 1.901a1 1 0 0 1-.421 1.609a1 1 0 0 1-1.075-.281a4.99 4.99 0 0 0-5.688-1.292A4.995 4.995 0 0 0 4 21a1 1 0 0 1-2 0m16-7h.01a1 1 0 0 1 0 2H18a1 1 0 0 1 0-2m1 4v3a1 1 0 0 1-2 0v-3a1 1 0 0 1 2 0");
}
</style><g class="cuyn6tgcc"><path class="c_x7k131a"/><path class="rxqbw9dqz"/></g>`,
		"fallback": "coolicons:user-info-corner-bulk-sharp",
	});
}

export default Component;
