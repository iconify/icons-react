import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/l_kkjcuyk.css';
import '../../css/n/nhb36kbgk.css';
import '../../css/f/fbu9arbzq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="l_kkjcuyk"/><path class="nhb36kbgk"/><path class="fbu9arbzq"/></g>`,
		"fallback": "kineticons:ice-pop-filled",
	});
}

export default Component;
