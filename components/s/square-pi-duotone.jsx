import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/irrffbcbq.css';
import '../../css/t/tu0fdo1xi.css';
import '../../css/i/injz09b1k.css';
import '../../css/b/b2y2c5izc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="irrffbcbq"/><path class="irrffbcbq"/><path class="tu0fdo1xi"/><path class="injz09b1k"/><path class="b2y2c5izc"/></g>`,
		"fallback": "kineticons:square-pi-duotone",
	});
}

export default Component;
