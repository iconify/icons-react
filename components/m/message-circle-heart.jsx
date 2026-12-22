import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/f/feiqh3squ.css';
import '../../css/r/rkpl_xbqa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="feiqh3squ"/><path class="rkpl_xbqa"/></g>`,
		"fallback": "matita:message-circle-heart",
	});
}

export default Component;
