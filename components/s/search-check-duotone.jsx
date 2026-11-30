import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/ik_uxnbab.css';
import '../../css/p/phwthn8pr.css';
import '../../css/d/d-86gqbxp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ik_uxnbab"/><path class="phwthn8pr"/><path class="ik_uxnbab"/><path class="d-86gqbxp"/></g>`,
		"fallback": "kineticons:search-check-duotone",
	});
}

export default Component;
