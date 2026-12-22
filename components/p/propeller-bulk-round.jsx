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

.vtstx1bes {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m8.167 9.927l.636-4.579A2.72 2.72 0 0 1 11.5 3a2.5 2.5 0 0 1 1.768.732c.47.47.733 1.104.732 1.768v5.462l.051.047a3 3 0 0 1 2.7.508l3.647 2.84a2.72 2.72 0 0 1 .685 3.51a2.48 2.48 0 0 1-1.518 1.165a2.5 2.5 0 0 1-1.897-.25l-4.73-2.731l-.066.021a3 3 0 0 1-1.79 2.084l-4.283 1.738a2.72 2.72 0 0 1-3.382-1.161a2.48 2.48 0 0 1-.25-1.897a2.5 2.5 0 0 1 1.165-1.518l4.73-2.731l.014-.068a3 3 0 0 1-.909-2.592");
}

.x8gse78cf {
  d: path("M9.236 12.032a3 3 0 1 1 5.527 2.338a3 3 0 0 1-5.527-2.338m2.057 1.875a1.001 1.001 0 1 0 1.414-1.417a1.001 1.001 0 0 0-1.414 1.417");
}
</style><g class="cuyn6tgcc"><path class="vtstx1bes"/><path class="x8gse78cf"/></g>`,
		"fallback": "coolicons:propeller-bulk-round",
	});
}

export default Component;
