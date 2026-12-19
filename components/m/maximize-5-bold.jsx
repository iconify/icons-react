import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/n4kvwgnll.css';
import '../../css/q/qtezr0btr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="n4kvwgnll"/><path class="qtezr0btr"/></g>`,
		"fallback": "fmicon:maximize-5-bold",
	});
}

export default Component;
