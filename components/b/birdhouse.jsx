import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rjcx9_bvs.css';
import '../../css/d/dvbcgvbdh.css';
import '../../css/q/qu_xg1bkk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rjcx9_bvs"/><circle class="dvbcgvbdh"/><circle class="qu_xg1bkk"/><line x1="12" x2="12" y1="18" y2="21.25"/></g>`,
		"fallback": "nodo:birdhouse",
	});
}

export default Component;
