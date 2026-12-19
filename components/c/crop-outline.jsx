import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/nitp-el6u.css';
import '../../css/s/sd_psccic.css';
import '../../css/v/vhu2oi0zg.css';
import '../../css/n/n7i2qfb9a.css';
import '../../css/l/lhuo69bdr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="nitp-el6u"/><path class="sd_psccic"/><path class="vhu2oi0zg"/><path class="n7i2qfb9a"/><path class="lhuo69bdr"/></g>`,
		"fallback": "fmicon:crop-outline",
	});
}

export default Component;
