import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/agvdw7b_k.css';
import '../../css/h/h9_h4vb5u.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="agvdw7b_k"/><path class="h9_h4vb5u"/></g>`,
		"fallback": "pullo:alarm-snooze-duotone",
	});
}

export default Component;
