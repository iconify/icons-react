import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/t85nqjbsk.css';
import '../../css/f/f5vhnk41o.css';
import '../../css/m/mmnw4xldq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="t85nqjbsk"/><path class="f5vhnk41o"/><path class="mmnw4xldq"/></g>`,
		"fallback": "fmicon:align-right-outline",
	});
}

export default Component;
