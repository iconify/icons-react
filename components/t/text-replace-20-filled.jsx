import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":20,"height":20};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.nnqgu_6ef {
  fill: currentColor;
  d: path("M15.5 12a3.7 3.7 0 0 1 2.52.994l.013.015l.005.005l.003.002h.001c-.002.003-.034.035-.542.52l.543-.518a.75.75 0 0 1-1.08 1.042l-.01-.01l-.065-.057A2.2 2.2 0 0 0 15.5 13.5c-.654 0-1.142.212-1.463.531c-.32.319-.537.805-.537 1.469c0 1.01.817 2 2 2a2.2 2.2 0 0 0 1.453-.55l.01-.01a.75.75 0 0 1 1.08 1.042l-.543-.518l.543.518l-.004.004l-.006.005l-.014.014l-.041.04q-.05.05-.14.122A3.7 3.7 0 0 1 15.5 19c-2.104 0-3.499-1.758-3.499-3.5c0-1.004.336-1.893.98-2.532c.642-.639 1.53-.968 2.52-.968M6 6.75a.75.75 0 0 1 0 1.5h-.125a3.125 3.125 0 1 0 0 6.25h1.564l-1.22-1.22a.75.75 0 1 1 1.061-1.06l2.5 2.5a.75.75 0 0 1 0 1.06l-2.5 2.5a.75.75 0 1 1-1.06-1.06L7.44 16H5.874a4.625 4.625 0 0 1 0-9.25zM8.75 1a.75.75 0 0 1 .75.75v2.654A3 3 0 1 1 11 10c-.575 0-1.11-.165-1.566-.445A.748.748 0 0 1 8 9.25v-7.5A.75.75 0 0 1 8.75 1M11 5.5a1.5 1.5 0 1 0 0 3a1.5 1.5 0 0 0 0-3");
}
</style><path class="nnqgu_6ef"/>`,
		"fallback": "fluent:text-replace-20-filled",
	});
}

export default Component;
