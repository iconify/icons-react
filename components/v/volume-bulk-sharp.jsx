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

.oc1jqsb2z {
  d: path("M12 20a1.002 1.002 0 0 1-1.707.707L6.586 17H3a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1h3.586l3.707-3.707A1 1 0 0 1 12 4ZM10 6.414L7.707 8.707A1 1 0 0 1 7 9H4v6h3c.265 0 .52.105.707.293L10 17.586Z");
}

.tw7y6mbhw {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M12 4v16a1.002 1.002 0 0 1-1.707.707L6.586 17H3a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1h3.586l3.707-3.707A1 1 0 0 1 12 4");
}
</style><g class="cuyn6tgcc"><path class="tw7y6mbhw"/><path class="oc1jqsb2z"/></g>`,
		"fallback": "coolicons:volume-bulk-sharp",
	});
}

export default Component;
