import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/i58vyeb_g.css';
import '../../css/b/beene2b4z.css';
import '../../css/g/g4ox2kago.css';
import '../../css/b/beubnmyra.css';
import '../../css/s/s_u_-1b9j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="i58vyeb_g"/><path class="beene2b4z"/><path class="g4ox2kago"/><path class="beubnmyra"/><path class="s_u_-1b9j"/></g>`,
		"fallback": "fmicon:gallery-slash-bold",
	});
}

export default Component;
