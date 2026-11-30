import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/jjom58bni.css';
import '../../css/l/liggaibee.css';
import '../../css/c/cya2h9bxi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="jjom58bni"/><path class="liggaibee"/><path class="cya2h9bxi"/></g>`,
		"fallback": "kineticons:bell-plain-filled",
	});
}

export default Component;
