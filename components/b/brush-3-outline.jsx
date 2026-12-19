import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/g_cq7wbgx.css';
import '../../css/a/aopvz7v9c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="g_cq7wbgx"/><path class="aopvz7v9c"/></g>`,
		"fallback": "fmicon:brush-3-outline",
	});
}

export default Component;
