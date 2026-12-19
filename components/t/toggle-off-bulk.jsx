import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/hv2n7qb8f.css';
import '../../css/d/d4g5gqbug.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="hv2n7qb8f"/><path class="d4g5gqbug"/></g>`,
		"fallback": "fmicon:toggle-off-bulk",
	});
}

export default Component;
