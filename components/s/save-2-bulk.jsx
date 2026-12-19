import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/bv27j9omk.css';
import '../../css/a/a8835xb0o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="bv27j9omk"/><path class="a8835xb0o"/></g>`,
		"fallback": "fmicon:save-2-bulk",
	});
}

export default Component;
