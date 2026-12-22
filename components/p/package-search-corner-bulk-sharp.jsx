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

.sqs2tpbyg {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m3.106 7.553l2-4A1 1 0 0 1 6 3h12c.379 0 .725.214.894.553l2 4c.07.139.106.292.106.447v3.465a1 1 0 0 1-1.293.956a5.73 5.73 0 0 0-3.117-.083c-1.03.25-1.97.782-2.715 1.534a5.74 5.74 0 0 0-1.536 2.716a5.74 5.74 0 0 0 .082 3.12A1 1 0 0 1 11.465 21H4a1 1 0 0 1-1-1V8c0-.155.036-.308.106-.447");
}

.xwu-t_0tw {
  d: path("M4 7h16a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2m17.321 12.907l1.386 1.386a.999.999 0 1 1-1.414 1.414l-1.386-1.386a3.83 3.83 0 1 1 1.414-1.414m-1.626-1.218a1.83 1.83 0 1 0-3.39-1.376a1.83 1.83 0 0 0 3.39 1.376");
}
</style><g class="cuyn6tgcc"><path class="sqs2tpbyg"/><path class="xwu-t_0tw"/></g>`,
		"fallback": "coolicons:package-search-corner-bulk-sharp",
	});
}

export default Component;
