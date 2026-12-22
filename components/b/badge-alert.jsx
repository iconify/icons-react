import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/w/wbni4d_bb.css';
import '../../css/a/aykwz1buo.css';
import '../../css/f/f6p7rebpw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="wbni4d_bb"/><path class="aykwz1buo"/><path class="f6p7rebpw"/></g>`,
		"fallback": "matita:badge-alert",
	});
}

export default Component;
