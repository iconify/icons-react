import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/y/y_t62euka.css';
import '../../css/b/bufs04j3y.css';
import '../../css/r/rk3ymjbce.css';
import '../../css/h/h6_thjblr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="y_t62euka"/><path class="bufs04j3y"/><path class="rk3ymjbce"/><path class="h6_thjblr"/></g>`,
		"fallback": "kineticons:plug-power-duotone",
	});
}

export default Component;
