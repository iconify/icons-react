import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/prx551bsr.css';
import '../../css/m/ml5_x3arc.css';
import '../../css/u/ux5uo508u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="prx551bsr"/><path class="ml5_x3arc"/><path class="ux5uo508u"/></g>`,
		"fallback": "biskit:user-check-2",
	});
}

export default Component;
