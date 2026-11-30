import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/egej_q5iz.css';
import '../../css/p/pi1z6k57y.css';
import '../../css/j/jho8_yo2k.css';
import '../../css/u/uey5mlo9x.css';
import '../../css/a/a0r7nb1bx.css';
import '../../css/o/o8wseql3r.css';
import '../../css/i/ilhxpuarf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="egej_q5iz"/><path class="pi1z6k57y"/><path class="jho8_yo2k"/><path class="uey5mlo9x"/><path class="a0r7nb1bx"/><path class="o8wseql3r"/><path class="ilhxpuarf"/></g>`,
		"fallback": "kineticons:wifi-sync",
	});
}

export default Component;
