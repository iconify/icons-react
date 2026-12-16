import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/m/m7b3m4blq.css';
import '../../css/t/tpe61zbnm.css';
import '../../css/i/i7jq6qbvv.css';
import '../../css/r/rk0ppj2vp.css';
import '../../css/y/yj4q-djqb.css';
import '../../css/t/tmv7j7jxo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGNUlwhbhq" x1="1.77" x2="22.23" y1="1.5" y2="21.26" gradientUnits="userSpaceOnUse"><stop offset="0" class="m7b3m4blq"/><stop offset=".28" class="tpe61zbnm"/><stop offset=".5" class="m7b3m4blq"/><stop offset=".78" class="i7jq6qbvv"/><stop offset="1" class="m7b3m4blq"/></linearGradient></defs><path stroke="url(#SVGNUlwhbhq)" class="rk0ppj2vp wm-k"/><path class="wm-shine yj4q-djqb"/><path class="tmv7j7jxo wm-shine"/></g>`,
		"fallback": "withicons-lunar:lungs",
	});
}

export default Component;
