import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/f8cqnjbhh.css';
import '../../css/x/x1ulq7zja.css';
import '../../css/r/rh9cileug.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="f8cqnjbhh"/><path class="x1ulq7zja"/><path class="rh9cileug"/></g>`,
		"fallback": "fmicon:call-received-bold",
	});
}

export default Component;
