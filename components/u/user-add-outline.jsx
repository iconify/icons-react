import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/nc72ohbfs.css';
import '../../css/i/ihxf82bnh.css';
import '../../css/w/wzmz2sbfm.css';
import '../../css/l/l59_7ebbg.css';
import '../../css/j/jaz7j9b6g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="nc72ohbfs"/><path class="ihxf82bnh"/><path class="wzmz2sbfm"/><path class="l59_7ebbg"/><path class="jaz7j9b6g"/></g>`,
		"fallback": "fmicon:user-add-outline",
	});
}

export default Component;
