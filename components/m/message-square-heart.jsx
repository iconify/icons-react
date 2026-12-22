import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/p/p8s-5obxq.css';
import '../../css/g/g6-dluvua.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="p8s-5obxq"/><path class="g6-dluvua"/></g>`,
		"fallback": "matita:message-square-heart",
	});
}

export default Component;
