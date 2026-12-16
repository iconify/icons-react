import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/z/zt-tqqxoo.css';
import '../../css/w/wkwfkbc4b.css';
import '../../css/h/h8a1pxbzk.css';
import '../../css/m/mk-c0obsk.css';
import '../../css/u/ucs1nqbnj.css';
import '../../css/d/dxdt24siu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="wm-shadow zt-tqqxoo"/><path class="wkwfkbc4b"/><path class="h8a1pxbzk"/><path class="mk-c0obsk"/><path class="ucs1nqbnj"/><path class="dxdt24siu"/></g>`,
		"fallback": "withicons-retro:message-square-quote",
	});
}

export default Component;
