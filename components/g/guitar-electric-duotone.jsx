import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/b8q0hxbzt.css';
import '../../css/z/zxklj6bww.css';
import '../../css/e/ef8hlib2d.css';
import '../../css/e/e2l4p1bil.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="b8q0hxbzt"/><path class="zxklj6bww"/><path class="ef8hlib2d"/><path class="b8q0hxbzt"/><path class="e2l4p1bil"/><path class="zxklj6bww"/></g>`,
		"fallback": "kineticons:guitar-electric-duotone",
	});
}

export default Component;
