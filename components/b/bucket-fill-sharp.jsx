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
		"content": `<style>.bhiojgbsb {
  fill: currentColor;
  d: path("M21 9a1 1 0 0 1 0 2h-1.165l-1.851 10.179A1 1 0 0 1 17 22H7c-.483 0-.897-.346-.984-.821L4.165 11H3a1 1 0 0 1 0-2h1.061a8.002 8.002 0 0 1 15.878 0Zm-3.082 0A6.002 6.002 0 0 0 6.082 9Z");
}
</style><path class="bhiojgbsb"/>`,
		"fallback": "coolicons:bucket-fill-sharp",
	});
}

export default Component;
