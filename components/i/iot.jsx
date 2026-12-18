import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kf1fv0bzv.css';
import '../../css/q/qu_xg1bkk.css';
import '../../css/z/z4rpqorjy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="kf1fv0bzv"/><circle class="qu_xg1bkk"/><path class="z4rpqorjy"/></g>`,
		"fallback": "nodo:iot",
	});
}

export default Component;
