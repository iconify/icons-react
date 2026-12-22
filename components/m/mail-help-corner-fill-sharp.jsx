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
		"content": `<style>.aejy2s9wr {
  fill: currentColor;
  d: path("M3.414 4h17.172l-6 6H9.414Zm10.113 8a5.97 5.97 0 0 1 3.856-1.969L22 5.414v5.383a1 1 0 0 1-1.5.866a4.9 4.9 0 0 0-2.003-.644a5 5 0 0 0-5.107 3.031a4.8 4.8 0 0 0-.39 1.884c0 .424.048.782.208 1.178l.607 1.517A1 1 0 0 1 12.886 20H3a1 1 0 0 1-1-1V5.414l6.293 6.293A1 1 0 0 0 9 12ZM15 16a3 3 0 1 1 3 3a1 1 0 0 1 0-2a1.001 1.001 0 0 0 .707-1.707a1 1 0 0 0-1.094-.215A.99.99 0 0 0 17 16a1 1 0 0 1-2 0m3 4h.01a1 1 0 0 1 0 2H18a1 1 0 0 1 0-2");
}
</style><path class="aejy2s9wr"/>`,
		"fallback": "coolicons:mail-help-corner-fill-sharp",
	});
}

export default Component;
