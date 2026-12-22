import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/g/g_x9biq1v.css';
import '../../css/c/c-wgbjt8k.css';
import '../../css/d/dpj56bcej.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="g_x9biq1v"/><path class="c-wgbjt8k"/><path class="dpj56bcej"/></g>`,
		"fallback": "matita:message-square-share",
	});
}

export default Component;
