import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/dzsotfbjq.css';
import '../../css/x/xx8-ldwik.css';
import '../../css/g/ggmp-yh4k.css';
import '../../css/h/hm0k6vjes.css';
import '../../css/w/w1wsb1_gf.css';
import '../../css/w/wqvh58bvw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="dzsotfbjq"/><path class="xx8-ldwik"/><path class="ggmp-yh4k"/><path class="hm0k6vjes"/><path class="w1wsb1_gf"/><path class="dzsotfbjq"/><path class="wqvh58bvw"/></g>`,
		"fallback": "kineticons:bot-message-duotone",
	});
}

export default Component;
