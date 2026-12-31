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

.fbz99qbfj {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M7 20a6 6 0 0 1-.74-11.955c.51-1.382 1.37-2.642 2.568-3.516a6.2 6.2 0 0 1 4.178-1.188c.728.06 1.438.252 2.096.566c2.356 1.12 3.586 3.474 3.843 5.992A1.003 1.003 0 0 1 17.957 11a5 5 0 0 0-1.867.374a5.02 5.02 0 0 0-2.625 2.501a5 5 0 0 0-.467 1.848c-.01.177-.067.349-.165.497A5 5 0 0 0 12 19a1 1 0 0 1-1 1Z");
}

.vg1w00b1m {
  d: path("M15 16.764V16a3 3 0 1 1 6 0v.764A3 3 0 0 1 19 22h-2a3 3 0 0 1-2-5.236M17 16h2a1 1 0 0 0-2 0");
}
</style><g class="cuyn6tgcc"><path class="fbz99qbfj"/><path class="vg1w00b1m"/></g>`,
		"fallback": "coolicons:cloud-lock-corner-bulk-round",
	});
}

export default Component;
