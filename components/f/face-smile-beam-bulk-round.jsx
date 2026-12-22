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

.riis51qtn {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 12C2 6.477 6.477 2 12 2s10 4.477 10 10s-4.477 10-10 10S2 17.523 2 12");
}

.ynjvlsb1m {
  d: path("M7.091 8.405a2.622 2.622 0 0 1 3.832 1.21a1 1 0 0 1-1.846.77A.615.615 0 0 0 8.5 10a.615.615 0 0 0-.577.385a1 1 0 0 1-1.846-.77a2.6 2.6 0 0 1 1.014-1.21m7 0a2.622 2.622 0 0 1 3.832 1.21a1 1 0 0 1-.538 1.308a1 1 0 0 1-1.308-.538A.615.615 0 0 0 15.5 10a.615.615 0 0 0-.577.385a1 1 0 0 1-1.846-.77a2.6 2.6 0 0 1 1.014-1.21m-5.384 4.888a4.656 4.656 0 0 0 6.586 0a1 1 0 1 1 1.414 1.414a6.653 6.653 0 0 1-9.414 0a.999.999 0 1 1 1.414-1.414");
}
</style><g class="cuyn6tgcc"><path class="riis51qtn"/><path class="ynjvlsb1m"/></g>`,
		"fallback": "coolicons:face-smile-beam-bulk-round",
	});
}

export default Component;
