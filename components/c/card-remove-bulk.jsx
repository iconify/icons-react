import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/pg5ud-bcf.css';
import '../../css/m/mkrn8lbjm.css';
import '../../css/f/fnj_yg9fb.css';
import '../../css/m/mn373wb9e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="pg5ud-bcf"/><path class="mkrn8lbjm"/><path class="fnj_yg9fb"/><path class="mn373wb9e"/></g>`,
		"fallback": "fmicon:card-remove-bulk",
	});
}

export default Component;
