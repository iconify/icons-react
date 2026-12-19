import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/dq7i7ui-s.css';
import '../../css/r/rrn7tcbmf.css';
import '../../css/e/ew6244cld.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="dq7i7ui-s"/><path class="rrn7tcbmf"/><path class="ew6244cld"/></g>`,
		"fallback": "fmicon:trend-up-outline",
	});
}

export default Component;
