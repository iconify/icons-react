import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/x/xt8g5ibco.css';
import '../../css/j/j7l9m0byd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="xt8g5ibco"/><path class="j7l9m0byd"/></g>`,
		"fallback": "matita:messages-square",
	});
}

export default Component;
