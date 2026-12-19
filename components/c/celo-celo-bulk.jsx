import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/vl9zh4oyt.css';
import '../../css/c/coivgdbir.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="vl9zh4oyt"/><path class="coivgdbir"/></g>`,
		"fallback": "fmicon:celo-celo-bulk",
	});
}

export default Component;
