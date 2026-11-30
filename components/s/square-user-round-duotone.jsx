import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/irrffbcbq.css';
import '../../css/v/v8s1htbdm.css';
import '../../css/v/vwdu73b8x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="irrffbcbq"/><path class="v8s1htbdm"/><path class="vwdu73b8x"/><path class="irrffbcbq"/></g>`,
		"fallback": "kineticons:square-user-round-duotone",
	});
}

export default Component;
