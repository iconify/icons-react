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
		"content": `<style>.c55zwabhz {
  d: path("m13 6.586l3.293-3.293A1 1 0 0 1 18 4v5a1 1 0 0 1-2 0V6.414L13.414 9l4.293 4.293A1 1 0 0 1 18 14v7a1.002 1.002 0 0 1-1.707.707L13 18.414V21a1 1 0 0 1-2 0v-2.586l-3.293 3.293A1 1 0 0 1 6 21v-7c0-.265.105-.52.293-.707L10.586 9L8 6.414V9a1 1 0 0 1-2 0V4a1.002 1.002 0 0 1 1.707-.707L11 6.586V3a1 1 0 0 1 2 0Zm-2 4.828l-3 3v4.172l3-3Zm2 4.172l3 3v-4.172l-3-3Z");
}

.cuyn6tgcc {
  fill: currentColor;
}

.n12v0pstu {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3 16a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1h18a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1h-4a1 1 0 0 1 0-2h3v-4H4v4h3a1 1 0 0 1 0 2Z");
}
</style><g class="cuyn6tgcc"><path class="n12v0pstu"/><path class="c55zwabhz"/></g>`,
		"fallback": "coolicons:perplexity-bulk-sharp",
	});
}

export default Component;
