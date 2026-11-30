import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/gyxgvcy-v.css';
import '../../css/u/udimcu0qp.css';
import '../../css/h/hcn-wubvk.css';
import '../../css/t/toy0nxbdm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="gyxgvcy-v"/><path class="udimcu0qp"/><path class="gyxgvcy-v"/><path class="udimcu0qp"/><path class="hcn-wubvk"/><path class="toy0nxbdm"/></g>`,
		"fallback": "kineticons:align-horizontal-space-between-duotone",
	});
}

export default Component;
