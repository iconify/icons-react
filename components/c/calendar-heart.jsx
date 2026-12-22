import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/w/ww4l8vxzr.css';
import '../../css/u/uwmiyda1w.css';
import '../../css/p/p42bm8b7p.css';
import '../../css/x/x1y23pbib.css';
import '../../css/l/l71d7ob5n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="ww4l8vxzr"/><path class="uwmiyda1w"/><path class="p42bm8b7p"/><path class="x1y23pbib"/><path class="l71d7ob5n"/></g>`,
		"fallback": "matita:calendar-heart",
	});
}

export default Component;
