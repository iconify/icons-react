import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/n/nkxchqbvv.css';
import '../../css/k/ks0dt3bgw.css';
import '../../css/i/idx6q81pu.css';
import '../../css/y/yhtrmpbor.css';
import '../../css/h/ha0uxomua.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="nkxchqbvv wm-shadow"/><path class="ks0dt3bgw wm-k"/><path class="idx6q81pu wm-a"/><path class="wm-k yhtrmpbor"/><path class="ha0uxomua wm-a"/></g>`,
		"fallback": "withicons:kanban-engrave",
	});
}

export default Component;
