import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/j0wxtac9x.css';
import '../../css/c/c4nw-2j4f.css';
import '../../css/m/me3lwxbkw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="j0wxtac9x"/><path class="c4nw-2j4f"/><path class="me3lwxbkw"/></g>`,
		"fallback": "fmicon:convert-outline",
	});
}

export default Component;
