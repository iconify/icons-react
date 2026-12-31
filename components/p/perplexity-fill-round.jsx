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
		"content": `<style>.egfpmeb0f {
  fill: currentColor;
  d: path("M13 3v3.586l3.293-3.293A1 1 0 0 1 18 4v4h3a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1h-3v5a1.002 1.002 0 0 1-1.707.707L13 18.414V21a1 1 0 0 1-2 0v-2.586l-3.293 3.293A1 1 0 0 1 6 21v-5H3a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1h3V4a1.002 1.002 0 0 1 1.707-.707L11 6.586V3a1 1 0 0 1 2 0M8 8h1.586L8 6.414Zm8-1.586L14.414 8H16ZM4 10v4h2c0-.265.105-.52.293-.707L9.586 10Zm13.707 3.293A1 1 0 0 1 18 14h2v-4h-5.586ZM8 18.586l3-3v-4.172l-3 3Zm5-3l3 3v-4.172l-3-3Z");
}
</style><path class="egfpmeb0f"/>`,
		"fallback": "coolicons:perplexity-fill-round",
	});
}

export default Component;
