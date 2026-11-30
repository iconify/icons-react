import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/z/zpqeanbke.css';
import '../../css/q/qglsdwbfm.css';
import '../../css/d/d1rrxjb6g.css';
import '../../css/q/q5zki7buu.css';
import '../../css/y/yppf1sb7c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="zpqeanbke"/><path class="qglsdwbfm"/><path class="d1rrxjb6g"/><path class="q5zki7buu"/><path class="yppf1sb7c"/></g>`,
		"fallback": "kineticons:playlist-duotone",
	});
}

export default Component;
