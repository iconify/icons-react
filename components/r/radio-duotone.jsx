import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/s/sdsuvnbqp.css';
import '../../css/w/wt5g5fx9r.css';
import '../../css/o/oscfbdt-k.css';
import '../../css/b/b97zolbna.css';
import '../../css/w/wzbtc512b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="sdsuvnbqp"/><path class="wt5g5fx9r"/><path class="oscfbdt-k"/><path class="b97zolbna"/><path class="wzbtc512b"/></g>`,
		"fallback": "kineticons:radio-duotone",
	});
}

export default Component;
