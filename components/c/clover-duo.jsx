import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/i-slfbbbd.css';
import '../../css/j/jz53q1bjw.css';
import '../../css/l/ldu9_mtko.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="i-slfbbbd"/><path class="jz53q1bjw wm-a"/><path class="ldu9_mtko"/></g>`,
		"fallback": "withicons:clover-duo",
	});
}

export default Component;
