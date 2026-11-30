import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/grkx_2bet.css';
import '../../css/p/p7e7lbcoi.css';
import '../../css/g/gsome1bsw.css';
import '../../css/v/v0sr33bkh.css';
import '../../css/k/koewlnbun.css';
import '../../css/u/u1l7q1blj.css';
import '../../css/e/ep-2zachu.css';
import '../../css/t/tb-3q2ztn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="grkx_2bet"/><path class="p7e7lbcoi"/><path class="gsome1bsw"/><path class="v0sr33bkh"/><path class="koewlnbun"/><path class="u1l7q1blj"/><path class="ep-2zachu"/><path class="tb-3q2ztn"/></g>`,
		"fallback": "kineticons:swords",
	});
}

export default Component;
