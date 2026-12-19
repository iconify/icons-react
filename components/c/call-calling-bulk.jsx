import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/elad3ybqp.css';
import '../../css/i/i7x-64p2x.css';
import '../../css/o/o18hzqbxf.css';
import '../../css/r/rh9cileug.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="elad3ybqp"/><path class="i7x-64p2x"/><path class="o18hzqbxf"/><path class="rh9cileug"/></g>`,
		"fallback": "fmicon:call-calling-bulk",
	});
}

export default Component;
