import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/so7639bqv.css';
import '../../css/g/g9c4ykb9u.css';
import '../../css/w/wqfx3ybur.css';
import '../../css/c/c1_g3ojiy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="so7639bqv"/><path class="g9c4ykb9u"/><path class="wqfx3ybur"/><path class="c1_g3ojiy"/></g>`,
		"fallback": "kineticons:square-arrow-right-exit-duotone",
	});
}

export default Component;
