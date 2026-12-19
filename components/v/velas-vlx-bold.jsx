import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qrmtmtalq.css';
import '../../css/l/l3sojuh5d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="qrmtmtalq"/><path class="l3sojuh5d"/></g>`,
		"fallback": "fmicon:velas-vlx-bold",
	});
}

export default Component;
