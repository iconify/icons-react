import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/l72wyycbo.css';
import '../../css/d/d_v-mrbqn.css';
import '../../css/x/x58s1bozc.css';
import '../../css/u/uadefenvd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="l72wyycbo"/><path class="d_v-mrbqn"/><path class="x58s1bozc"/><path class="uadefenvd"/></g>`,
		"fallback": "kineticons:martini-filled",
	});
}

export default Component;
