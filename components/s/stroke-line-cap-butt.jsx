import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/q9dknlojm.css';
import '../../css/h/hm0k6vjes.css';
import '../../css/j/jkzz9xjfs.css';
import '../../css/w/w1wsb1_gf.css';
import '../../css/d/dmf-ucc8f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="q9dknlojm"/><path class="hm0k6vjes"/><path class="jkzz9xjfs"/><path class="w1wsb1_gf"/><path class="dmf-ucc8f"/></g>`,
		"fallback": "kineticons:stroke-line-cap-butt",
	});
}

export default Component;
