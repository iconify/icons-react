import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/v5-v_jb_j.css';
import '../../css/r/rp3p2ub1w.css';
import '../../css/l/le2izp4yr.css';
import '../../css/e/exweenbus.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="v5-v_jb_j"/><path class="rp3p2ub1w"/><path class="le2izp4yr"/><path class="exweenbus"/></g>`,
		"fallback": "biskit:traffic-light",
	});
}

export default Component;
