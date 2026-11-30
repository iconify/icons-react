import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/oo956_4_j.css';
import '../../css/m/m8ym0nb1o.css';
import '../../css/k/kvz92tdru.css';
import '../../css/o/o_o5tvw8q.css';
import '../../css/o/oqfv9rb9x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="oo956_4_j"/><path class="m8ym0nb1o"/><path class="kvz92tdru"/><path class="o_o5tvw8q"/><path class="oqfv9rb9x"/></g>`,
		"fallback": "kineticons:tent-duotone",
	});
}

export default Component;
