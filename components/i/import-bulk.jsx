import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/g3b-8yvtu.css';
import '../../css/u/u_k186b8c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="g3b-8yvtu"/><path class="u_k186b8c"/></g>`,
		"fallback": "fmicon:import-bulk",
	});
}

export default Component;
