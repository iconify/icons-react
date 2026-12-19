import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/muh2glplc.css';
import '../../css/n/n2fp34lwg.css';
import '../../css/o/o6d4eac8q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="muh2glplc"/><path class="n2fp34lwg"/><path class="o6d4eac8q"/></g>`,
		"fallback": "fmicon:arrow-up-3-outline",
	});
}

export default Component;
