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
		"content": `<style>.kuxsn2e1m {
  fill: currentColor;
  d: path("M11 5a1 1 0 0 0 2 0V2.049A10.01 10.01 0 0 1 21.951 11H19a1 1 0 0 0 0 2h2.951A10.01 10.01 0 0 1 13 21.951V19a1 1 0 0 0-2 0v2.951A10.01 10.01 0 0 1 2.049 13H5a1 1 0 0 0 0-2H2.049A10.01 10.01 0 0 1 11 2.049Zm1.725 7.725l-3.529-.706a1.001 1.001 0 0 0-.392 1.962l5 1a1 1 0 0 0 1.177-1.177l-1-5a1.001 1.001 0 0 0-1.962.392Z");
}
</style><path class="kuxsn2e1m"/>`,
		"fallback": "coolicons:compass-down-right-fill-sharp",
	});
}

export default Component;
