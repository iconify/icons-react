import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/jjom58bni.css';
import '../../css/l/liggaibee.css';
import '../../css/c/cya2h9bxi.css';
import '../../css/v/ves6qf3ie.css';
import '../../css/z/z4b0lsl8g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="jjom58bni"/><path class="liggaibee"/><path class="cya2h9bxi"/><path class="ves6qf3ie"/><path class="z4b0lsl8g"/></g>`,
		"fallback": "kineticons:bell-ring-filled",
	});
}

export default Component;
