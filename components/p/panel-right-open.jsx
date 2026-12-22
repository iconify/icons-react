import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/r/rgevs3hxh.css';
import '../../css/b/buvpb7l3t.css';
import '../../css/w/wj9ja5b1y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="rgevs3hxh"/><path class="buvpb7l3t"/><path class="wj9ja5b1y"/></g>`,
		"fallback": "matita:panel-right-open",
	});
}

export default Component;
