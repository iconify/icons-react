import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/x-x0ofiog.css';
import '../../css/h/h_g2q2z6f.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="x-x0ofiog"/><path class="h_g2q2z6f"/></g>`,
		"fallback": "pullo:sun-moon-duotone",
	});
}

export default Component;
