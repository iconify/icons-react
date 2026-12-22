import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/f/fe2tt83ln.css';
import '../../css/c/c_8wx72tp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="fe2tt83ln"/><path class="c_8wx72tp"/></g>`,
		"fallback": "matita:message-square-more",
	});
}

export default Component;
