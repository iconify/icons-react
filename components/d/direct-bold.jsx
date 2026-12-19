import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/fqfo3z1lb.css';
import '../../css/n/nhla10bhx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="fqfo3z1lb"/><path class="nhla10bhx"/></g>`,
		"fallback": "fmicon:direct-bold",
	});
}

export default Component;
