import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yirxaabex.css';
import '../../css/n/ne_pf3gqe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="yirxaabex"/><path class="ne_pf3gqe"/></g>`,
		"fallback": "biskit:separator-horizontal",
	});
}

export default Component;
