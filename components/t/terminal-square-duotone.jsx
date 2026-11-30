import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/irrffbcbq.css';
import '../../css/c/cw-r56dff.css';
import '../../css/c/cn1mb64lb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="irrffbcbq"/><path class="cw-r56dff"/><path class="cn1mb64lb"/><path class="irrffbcbq"/></g>`,
		"fallback": "kineticons:terminal-square-duotone",
	});
}

export default Component;
