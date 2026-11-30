import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/o/otmz5_bds.css';
import '../../css/k/kbt14zb4f.css';
import '../../css/m/mivel__yn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="otmz5_bds"/><path class="kbt14zb4f"/><path class="mivel__yn"/></g>`,
		"fallback": "kineticons:fishing-rod-duotone",
	});
}

export default Component;
