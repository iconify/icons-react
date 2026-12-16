import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/u2n7n3r7e.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/ug441vpla.css';
import '../../css/t/t5vt4koid.css';
import '../../css/j/jdz2fxvxp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="secondary u2n7n3r7e"/><g class="dt0cm9dhy primary"><path class="ug441vpla"/><path class="t5vt4koid"/><path class="jdz2fxvxp"/></g>`,
		"fallback": "iconaut:print-portrait-long-duo",
	});
}

export default Component;
