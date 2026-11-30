import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/ik_uxnbab.css';
import '../../css/d/d-86gqbxp.css';
import '../../css/f/f_-gw6caf.css';
import '../../css/t/t03598l6x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ik_uxnbab"/><path class="ik_uxnbab"/><path class="d-86gqbxp"/><path class="f_-gw6caf"/><path class="t03598l6x"/></g>`,
		"fallback": "kineticons:search-alert-duotone",
	});
}

export default Component;
