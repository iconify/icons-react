import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/zistk-b0s.css';
import '../../css/f/fkf_gcbra.css';
import '../../css/f/f2vh026ub.css';
import '../../css/h/hgjyjobhk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="zistk-b0s"/><path class="zistk-b0s"/><path class="fkf_gcbra"/><path class="f2vh026ub"/><path class="hgjyjobhk"/></g>`,
		"fallback": "kineticons:message-square-diff-duotone",
	});
}

export default Component;
