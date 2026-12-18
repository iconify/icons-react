import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rfelw5qjr.css';
import '../../css/q/qmyhzlbfb.css';
import '../../css/f/f87wa0bbs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rfelw5qjr"/><rect class="qmyhzlbfb"/><path class="f87wa0bbs"/></g>`,
		"fallback": "nodo:dual-sim",
	});
}

export default Component;
