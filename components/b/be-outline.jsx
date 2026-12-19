import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/ahtgfpzda.css';
import '../../css/l/lb8y1vuyf.css';
import '../../css/q/qvornybxt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ahtgfpzda"/><path class="lb8y1vuyf"/><path class="qvornybxt"/></g>`,
		"fallback": "fmicon:be-outline",
	});
}

export default Component;
