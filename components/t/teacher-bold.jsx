import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/a64h27jud.css';
import '../../css/a/aahau2yyt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="a64h27jud"/><path class="aahau2yyt"/></g>`,
		"fallback": "fmicon:teacher-bold",
	});
}

export default Component;
