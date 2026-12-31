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
		"content": `<style>.ieotc2-fh {
  fill: currentColor;
  d: path("M15.373 4.617a1.6 1.6 0 0 0 1.542 1.505a1 1 0 0 1 .963.963a1.58 1.58 0 0 0 .773 1.312a1.58 1.58 0 0 0 1.521.071a1 1 0 0 1 1.391.608a9.86 9.86 0 0 1 .279 4.732a10 10 0 0 1-5.098 6.995a9.99 9.99 0 0 1-8.637.411a10.03 10.03 0 0 1-5.321-5.321A10.002 10.002 0 0 1 14.924 2.437a1.002 1.002 0 0 1 .608 1.391a1.6 1.6 0 0 0-.159.789m-3.778.932l-1.279-.569a1 1 0 1 0-.814 1.827l1.279.569a.999.999 0 1 0 .814-1.827M5.608 10.46a1.001 1.001 0 0 0 1.989-.209L7.43 8.659a1.001 1.001 0 0 0-1.989.209ZM9 12a3 3 0 1 0 6 0a3 3 0 0 0-6 0m10.088 1.358a1 1 0 0 0-1.286-1.532l-1.072.9a1 1 0 0 0 1.285 1.532Zm-13.249.324l-.386 1.345a1 1 0 0 0 1.923.552l.385-1.346a.999.999 0 1 0-1.922-.551m10.163 4.397l.573-1.493a1 1 0 1 0-1.867-.717l-.573 1.494a1 1 0 1 0 1.867.716m-5.399 1.009a.999.999 0 1 0 1.03-1.714l-1.543-.927a1 1 0 1 0-1.03 1.714Z");
}
</style><path class="ieotc2-fh"/>`,
		"fallback": "coolicons:donut-bite-fill-sharp",
	});
}

export default Component;
