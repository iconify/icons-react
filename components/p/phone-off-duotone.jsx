import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/nowpqbvqj.css';
import '../../css/i/i15_i7cja.css';
import '../../css/z/zp77a9bri.css';
import '../../css/s/siq-obbpx.css';
import '../../css/u/uwo_1614e.css';
import '../../css/l/lq81h7l0p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="nowpqbvqj"/><path class="i15_i7cja"/><path class="zp77a9bri"/><path class="siq-obbpx"/><path class="uwo_1614e"/><path class="lq81h7l0p"/></g>`,
		"fallback": "kineticons:phone-off-duotone",
	});
}

export default Component;
