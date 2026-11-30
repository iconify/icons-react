import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/tj-gxvbnz.css';
import '../../css/k/kmu3imdzh.css';
import '../../css/v/v-yh1jesg.css';
import '../../css/w/wthp1nbxj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="tj-gxvbnz"/><path class="kmu3imdzh"/><path class="tj-gxvbnz"/><path class="v-yh1jesg"/><path class="wthp1nbxj"/></g>`,
		"fallback": "kineticons:kayak-duotone",
	});
}

export default Component;
