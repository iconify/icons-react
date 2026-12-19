import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/uwu6t5des.css';
import '../../css/u/u4fktubbc.css';
import '../../css/f/fqfo3z1lb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="uwu6t5des"/><path class="u4fktubbc"/><path class="fqfo3z1lb"/></g>`,
		"fallback": "fmicon:direct-send-bulk",
	});
}

export default Component;
