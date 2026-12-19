import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/b6f-7sb-y.css';
import '../../css/m/mohgjl93n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="b6f-7sb-y"/><path class="mohgjl93n"/></g>`,
		"fallback": "fmicon:message-tick-bold",
	});
}

export default Component;
