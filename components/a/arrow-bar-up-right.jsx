import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/c5i_l2bjn.css';
import '../../css/d/dlo4rvbgk.css';
import '../../css/x/x55tbkbya.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="c5i_l2bjn"/><path class="dlo4rvbgk"/><path class="x55tbkbya"/></g>`,
		"fallback": "biskit:arrow-bar-up-right",
	});
}

export default Component;
