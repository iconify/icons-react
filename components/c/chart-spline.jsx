import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/t/t7x-55bkb.css';
import '../../css/u/u-xvm7zwe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="t7x-55bkb"/><path class="u-xvm7zwe"/></g>`,
		"fallback": "matita:chart-spline",
	});
}

export default Component;
