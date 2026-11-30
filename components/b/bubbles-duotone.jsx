import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/exm_9p2nq.css';
import '../../css/w/wik5wxbvy.css';
import '../../css/u/uwvb9ac4j.css';
import '../../css/e/em57_pb1b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="exm_9p2nq"/><path class="wik5wxbvy"/><path class="uwvb9ac4j"/><path class="em57_pb1b"/><path class="exm_9p2nq"/><path class="wik5wxbvy"/><path class="uwvb9ac4j"/></g>`,
		"fallback": "kineticons:bubbles-duotone",
	});
}

export default Component;
