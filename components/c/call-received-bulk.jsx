import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/f8cqnjbhh.css';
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
		"content": `<g class="cuyn6tgcc"><path class="f8cqnjbhh"/><path class="o18hzqbxf"/><path class="rh9cileug"/></g>`,
		"fallback": "fmicon:call-received-bulk",
	});
}

export default Component;
