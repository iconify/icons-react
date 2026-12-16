import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/c-jxl690u.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/sg94m55cx.css';
import '../../css/g/g3b_g53zp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="c-jxl690u secondary"/><g class="dt0cm9dhy primary"><path class="sg94m55cx"/><path class="g3b_g53zp"/></g>`,
		"fallback": "iconaut:crop-marks-duo",
	});
}

export default Component;
