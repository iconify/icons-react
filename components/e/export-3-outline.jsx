import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/jm7g4tbqq.css';
import '../../css/k/kvd1zijlr.css';
import '../../css/g/gmg--0bue.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="jm7g4tbqq"/><path class="kvd1zijlr"/><path class="gmg--0bue"/></g>`,
		"fallback": "fmicon:export-3-outline",
	});
}

export default Component;
