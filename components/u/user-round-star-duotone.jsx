import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qf_04vbhc.css';
import '../../css/d/dttrb8bpl.css';
import '../../css/t/tdjtmbjrf.css';
import '../../css/e/ek8orrb2u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="qf_04vbhc"/><path class="dttrb8bpl"/><path class="dttrb8bpl"/><path class="tdjtmbjrf"/><path class="ek8orrb2u"/></g>`,
		"fallback": "kineticons:user-round-star-duotone",
	});
}

export default Component;
