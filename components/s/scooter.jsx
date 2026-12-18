import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/inv8qh2ak.css';
import '../../css/e/eijlx6k-f.css';
import '../../css/i/iu3-2_d0z.css';
import '../../css/h/he2-qtsde.css';
import '../../css/o/ojowfghca.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="inv8qh2ak"/><path class="eijlx6k-f"/><path class="iu3-2_d0z"/><path class="he2-qtsde"/><path class="ojowfghca"/></g>`,
		"fallback": "biskit:scooter",
	});
}

export default Component;
