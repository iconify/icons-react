import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/lm764bkiz.css';
import '../../css/q/qu3djnsas.css';
import '../../css/t/tf-wl_bdz.css';
import '../../css/i/iczkec07u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="lm764bkiz"/><path class="qu3djnsas"/><path class="tf-wl_bdz"/><path class="iczkec07u"/></g>`,
		"fallback": "kineticons:bike",
	});
}

export default Component;
